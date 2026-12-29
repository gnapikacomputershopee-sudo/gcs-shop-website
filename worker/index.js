/**
 * Cloudflare Worker entrypoint for Gnapika Computer Shopee.
 *
 * - Serves all static Astro pages & assets directly via `env.ASSETS` (unlimited free static bandwidth).
 * - Handles `/api/v1/*` routes using Cloudflare D1 (`env.DB`) for public service booking & tracking.
 * - Authenticated outbound-only sync routes let Gnapika Desk pull new bookings and push sanitized
 *   repair statuses without ever exposing the shop's local SQLite or Supabase Postgres to the public.
 */

const ALLOWED_STATUSES = new Set([
  'RECEIVED',
  'CONFIRMED',
  'DIAGNOSING',
  'WAITING_PARTS',
  'REPAIRING',
  'READY',
  'DELIVERED',
  'CANCELLED',
]);

const SERVICE_CATALOG = {
  'srv-laptop-repair': 'LAPTOP_REPAIR',
  'srv-desktop-repair': 'DESKTOP_REPAIR',
  'srv-hardware-upgrades': 'HARDWARE_UPGRADE',
  'srv-computer-servicing': 'GENERAL_SERVICE',
  'srv-data-recovery': 'DATA_RECOVERY',
  'srv-custom-pc-assembly': 'CUSTOM_PC_BUILD',
  'srv-printer-servicing': 'PRINTER_SERVICE',
  'srv-cctv-solutions': 'CCTV_SERVICE',
  'srv-networking-solutions': 'NETWORKING',
  'srv-interactive-panels': 'INTERACTIVE_PANEL',
};

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_BOOKINGS_PER_HOUR_PER_IP = 8;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(String(value));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function generateRequestCode() {
  const yy = String(new Date().getUTCFullYear()).slice(-2);
  const rand = new Uint8Array(4);
  crypto.getRandomValues(rand);
  let suffix = '';
  for (let i = 0; i < 4; i++) suffix += CODE_ALPHABET[rand[i] % CODE_ALPHABET.length];
  return `GCS-${yy}-${suffix}`;
}

function normalizePhone(input) {
  const digits = String(input || '').replace(/\D/g, '');
  if (digits.length === 10) return { phone: `+91${digits}`, last4: digits.slice(-4) };
  if (digits.length === 12 && digits.startsWith('91')) {
    return { phone: `+${digits}`, last4: digits.slice(-4) };
  }
  if (digits.length >= 8 && digits.length <= 15) {
    return { phone: `+${digits}`, last4: digits.slice(-4) };
  }
  return null;
}

function cleanText(value, maxLen) {
  return String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, maxLen);
}

async function verifySyncAuth(request, env) {
  const expectedHash = cleanText(env.SYNC_API_KEY_SHA256, 128).toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(expectedHash)) {
    return { ok: false, status: 503, error: 'Sync API key is not configured.' };
  }
  const provided = request.headers.get('X-Gnapika-Sync-Key') || '';
  if (!provided || provided.length < 24) {
    return { ok: false, status: 401, error: 'Unauthorized.' };
  }
  const providedHash = await sha256Hex(provided);
  if (!timingSafeEqualHex(providedHash, expectedHash)) {
    return { ok: false, status: 401, error: 'Unauthorized.' };
  }
  return { ok: true };
}

async function checkRateLimit(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'local';
  const ipHash = await sha256Hex(`${env.RATE_LIMIT_SALT || 'gnapika'}:${ip}`);
  const hourBucket = new Date().toISOString().slice(0, 13);
  const row = await env.DB.prepare(
    'SELECT request_count FROM booking_rate_limits WHERE ip_hash = ? AND hour_bucket = ?'
  ).bind(ipHash, hourBucket).first();
  if (row && Number(row.request_count) >= MAX_BOOKINGS_PER_HOUR_PER_IP) {
    return false;
  }
  await env.DB.prepare(
    `INSERT INTO booking_rate_limits (ip_hash, hour_bucket, request_count)
     VALUES (?, ?, 1)
     ON CONFLICT(ip_hash, hour_bucket) DO UPDATE SET request_count = request_count + 1`
  ).bind(ipHash, hourBucket).run();
  return true;
}

async function handleCreateBooking(request, env) {
  if (!env.DB) {
    return json({ error: 'Online booking queue is awaiting D1 activation. Please call or message us on WhatsApp.', code: 'D1_UNCONFIGURED' }, 503);
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ error: 'Invalid booking payload.' }, 400);

  const serviceId = cleanText(body.serviceId, 64);
  const erpCategoryKey = SERVICE_CATALOG[serviceId];
  if (!erpCategoryKey) return json({ error: 'Please select a valid service.' }, 400);

  const serviceType = body.serviceType === 'home' ? 'home' : 'store';
  const customerName = cleanText(body.customerName, 100);
  const phoneParsed = normalizePhone(body.phone);
  const deviceBrandModel = cleanText(body.deviceBrandModel, 140);
  const issueSummary = cleanText(body.issueSummary, 800);
  const preferredDate = cleanText(body.preferredDate, 20);
  const address = cleanText(body.address, 300);
  const idempotencyKey = cleanText(body.idempotencyKey, 120);

  if (customerName.length < 2) return json({ error: 'Enter your name.' }, 400);
  if (!phoneParsed) return json({ error: 'Enter a valid 10-digit mobile number.' }, 400);
  if (issueSummary.length < 5) return json({ error: 'Describe the issue briefly.' }, 400);
  if (serviceType === 'home' && address.length < 8) {
    return json({ error: 'Enter your address for a home/on-site visit.' }, 400);
  }
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return json({ error: 'Select a valid preferred date.' }, 400);
  }

  // Deduplicate safe retries BEFORE rate limiting so flaky mobile networks never double-book.
  const effectiveKey = idempotencyKey || await sha256Hex(`${serviceId}:${phoneParsed.phone}:${issueSummary}:${preferredDate}`);
  const existing = await env.DB.prepare(
    'SELECT request_code, service_id, service_type, status, created_at FROM service_bookings WHERE idempotency_key = ?'
  ).bind(effectiveKey).first();
  if (existing) {
    return json({
      duplicate: true,
      requestCode: existing.request_code,
      status: existing.status,
      serviceId: existing.service_id,
      serviceType: existing.service_type,
      createdAt: existing.created_at,
    }, 200);
  }

  const allowed = await checkRateLimit(request, env);
  if (!allowed) {
    return json({ error: 'Too many requests from this network. Please call or message us on WhatsApp.' }, 429);
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  let requestCode = '';
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateRequestCode();
    try {
      await env.DB.prepare(
        `INSERT INTO service_bookings (
           id, request_code, idempotency_key, service_id, erp_category_key,
           service_type, customer_name, phone, phone_last4, device_brand_model,
           issue_summary, preferred_date, address, status, sync_state, created_at, updated_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'RECEIVED', 'PENDING', ?, ?)`
      ).bind(
        id,
        candidate,
        effectiveKey,
        serviceId,
        erpCategoryKey,
        serviceType,
        customerName,
        phoneParsed.phone,
        phoneParsed.last4,
        deviceBrandModel || null,
        issueSummary,
        preferredDate || null,
        serviceType === 'home' ? address : null,
        now,
        now
      ).run();
      requestCode = candidate;
      break;
    } catch (err) {
      if (!String(err?.message || '').includes('UNIQUE')) throw err;
    }
  }
  if (!requestCode) return json({ error: 'Could not assign a reference code. Please retry.' }, 503);

  return json({
    duplicate: false,
    requestCode,
    status: 'RECEIVED',
    serviceId,
    serviceType,
    phoneLast4: phoneParsed.last4,
    createdAt: now,
  }, 201);
}

async function handleStatusLookup(url, env) {
  if (!env.DB) {
    return json({ error: 'Status lookup is awaiting D1 activation. Please call or message us on WhatsApp.', code: 'D1_UNCONFIGURED' }, 503);
  }
  const code = cleanText(url.searchParams.get('code'), 32).toUpperCase();
  const phoneLast4 = cleanText(url.searchParams.get('phoneLast4'), 8).replace(/\D/g, '');
  if (!/^GCS-\d{2}-[A-Z0-9]{4}$/.test(code) || phoneLast4.length !== 4) {
    return json({ error: 'Enter your booking code (e.g. GCS-26-A7K9) and the last 4 digits of your phone number.' }, 400);
  }
  const row = await env.DB.prepare(
    `SELECT request_code, service_id, service_type, device_brand_model, status, public_note, preferred_date, updated_at, created_at
     FROM service_bookings
     WHERE request_code = ? AND phone_last4 = ?`
  ).bind(code, phoneLast4).first();

  if (!row) {
    return json({ error: 'No booking matched that reference code and phone digits.' }, 404);
  }
  // Strictly sanitized response — never exposes full phone, full address, email, or billing totals.
  return json({
    requestCode: row.request_code,
    serviceId: row.service_id,
    serviceType: row.service_type,
    deviceBrandModel: row.device_brand_model || '',
    status: row.status,
    publicNote: row.public_note || '',
    preferredDate: row.preferred_date || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

async function handleSyncPull(request, env) {
  if (!env.DB) return json({ error: 'D1 not configured.' }, 503);
  const auth = await verifySyncAuth(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);

  const url = new URL(request.url);
  const limit = Math.max(1, Math.min(100, Number(url.searchParams.get('limit') || 50)));
  const { results } = await env.DB.prepare(
    `SELECT id, request_code, service_id, erp_category_key, service_type, customer_name,
            phone, phone_last4, device_brand_model, issue_summary, preferred_date, address,
            status, public_note, sync_state, created_at, updated_at
     FROM service_bookings
     WHERE sync_state = 'PENDING'
     ORDER BY created_at ASC
     LIMIT ?`
  ).bind(limit).all();

  return json({ bookings: results || [] });
}

async function handleSyncPushStatus(request, env) {
  if (!env.DB) return json({ error: 'D1 not configured.' }, 503);
  const auth = await verifySyncAuth(request, env);
  if (!auth.ok) return json({ error: auth.error }, auth.status);

  const body = await request.json().catch(() => null);
  const updates = Array.isArray(body?.updates) ? body.updates : [];
  if (updates.length === 0 || updates.length > 100) {
    return json({ error: 'Provide between 1 and 100 status updates.' }, 400);
  }

  const now = new Date().toISOString();
  let updatedCount = 0;
  for (const item of updates) {
    const requestCode = cleanText(item?.requestCode, 32).toUpperCase();
    const status = cleanText(item?.status, 32).toUpperCase();
    const publicNote = cleanText(item?.publicNote, 240);
    const ackOnly = item?.ackOnly === true;
    if (!/^GCS-\d{2}-[A-Z0-9]{4}$/.test(requestCode)) continue;

    if (ackOnly) {
      const res = await env.DB.prepare(
        "UPDATE service_bookings SET sync_state = 'ACKED', updated_at = ? WHERE request_code = ?"
      ).bind(now, requestCode).run();
      if (res.meta?.changes) updatedCount += res.meta.changes;
      continue;
    }

    if (!ALLOWED_STATUSES.has(status)) continue;
    const res = await env.DB.prepare(
      `UPDATE service_bookings
       SET status = ?, public_note = ?, sync_state = 'ACKED', updated_at = ?
       WHERE request_code = ?`
    ).bind(status, publicNote || null, now, requestCode).run();
    if (res.meta?.changes) updatedCount += res.meta.changes;
  }

  return json({ ok: true, updated: updatedCount });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      if (path === '/api/v1/health' && request.method === 'GET') {
        return json({ ok: true, d1Configured: Boolean(env.DB), syncConfigured: Boolean(env.SYNC_API_KEY_SHA256) });
      }
      if (path === '/api/v1/service-requests' && request.method === 'POST') {
        return await handleCreateBooking(request, env);
      }
      if (path === '/api/v1/service-status' && request.method === 'GET') {
        return await handleStatusLookup(url, env);
      }
      if (path === '/api/v1/sync/service-requests' && request.method === 'GET') {
        return await handleSyncPull(request, env);
      }
      if (path === '/api/v1/sync/service-status' && request.method === 'POST') {
        return await handleSyncPushStatus(request, env);
      }
      if (path.startsWith('/api/v1/')) {
        return json({ error: 'Not found.' }, 404);
      }
    } catch (err) {
      console.error('Worker API error:', err);
      return json({ error: 'Service temporarily unavailable.' }, 500);
    }

    return env.ASSETS.fetch(request);
  },
};
