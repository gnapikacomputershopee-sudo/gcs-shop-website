import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import worker from '../worker/index.js';

/** Minimal Cloudflare D1 binding shim backed by built-in node:sqlite. */
function makeD1Shim(schemaSql) {
  const db = new DatabaseSync(':memory:');
  db.exec(schemaSql);
  return {
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...values) {
          args = values;
          return stmt;
        },
        async first() {
          return db.prepare(sql).get(...args) ?? null;
        },
        async all() {
          return { results: db.prepare(sql).all(...args) };
        },
        async run() {
          const info = db.prepare(sql).run(...args);
          return { meta: { changes: Number(info.changes ?? 0) } };
        },
      };
      return stmt;
    },
    close: () => db.close(),
  };
}

test('Cloudflare Worker + D1 booking, sanitized status lookup, sync auth, and static passthrough', async () => {
  const schemaSql = await readFile(new URL('../d1/schema.sql', import.meta.url), 'utf8');
  const d1 = makeD1Shim(schemaSql);
  const syncKey = 'gnapika-sync-secret-test-key-0123456789';
  const syncHash = crypto.createHash('sha256').update(syncKey).digest('hex');
  const env = {
    DB: d1,
    SYNC_API_KEY_SHA256: syncHash,
    RATE_LIMIT_SALT: 'test-salt',
    ASSETS: {
      fetch: async () => new Response('<html>static ok</html>', { status: 200 }),
    },
  };

  try {
    // 1. Static route passes directly to env.ASSETS.
    const staticRes = await worker.fetch(new Request('https://gnapikacomputershopee.in/products'), env);
    assert.equal(staticRes.status, 200);
    assert.equal(await staticRes.text(), '<html>static ok</html>');

    // 2. Gracefully returns 503 if D1 isn't bound yet.
    const unconfRes = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
      }),
      { ...env, DB: undefined }
    );
    assert.equal(unconfRes.status, 503);

    // 3. Create service booking + verify home visit requires address.
    const badHome = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '1.2.3.4' },
        body: JSON.stringify({
          serviceId: 'srv-cctv-solutions',
          serviceType: 'home',
          customerName: 'Asha',
          phone: '9493471414',
          issueSummary: 'Need 4 CCTV cameras installed',
        }),
      }),
      env
    );
    assert.equal(badHome.status, 400);

    const payload = {
      serviceId: 'srv-interactive-panels',
      serviceType: 'store',
      customerName: 'Suresh',
      phone: '9493471414',
      deviceBrandModel: '75-inch Smart Panel',
      issueSummary: 'Interactive flat panel calibration and OPS check',
      preferredDate: '2026-12-30',
      idempotencyKey: 'idem-panel-001',
    };
    const createRes = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '1.2.3.4' },
        body: JSON.stringify(payload),
      }),
      env
    );
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.match(created.requestCode, /^GCS-\d{2}-[A-Z0-9]{4}$/);
    assert.equal(created.status, 'RECEIVED');

    // 4. Duplicate retry returns exact same requestCode (no double booking).
    const dupRes = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/service-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '1.2.3.4' },
        body: JSON.stringify(payload),
      }),
      env
    );
    assert.equal(dupRes.status, 200);
    const dupData = await dupRes.json();
    assert.equal(dupData.duplicate, true);
    assert.equal(dupData.requestCode, created.requestCode);

    // 5. Public status lookup requires code + phoneLast4 and hides PII.
    const wrongPhone = await worker.fetch(
      new Request(`https://gnapikacomputershopee.in/api/v1/service-status?code=${created.requestCode}&phoneLast4=9999`),
      env
    );
    assert.equal(wrongPhone.status, 404);

    const statusRes = await worker.fetch(
      new Request(`https://gnapikacomputershopee.in/api/v1/service-status?code=${created.requestCode}&phoneLast4=1414`),
      env
    );
    assert.equal(statusRes.status, 200);
    const statusData = await statusRes.json();
    assert.equal(statusData.requestCode, created.requestCode);
    assert.equal('phone' in statusData, false);
    assert.equal('address' in statusData, false);
    assert.equal('customerName' in statusData, false);

    // 6. Sync endpoints require X-Gnapika-Sync-Key.
    const unauthPull = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/sync/service-requests'),
      env
    );
    assert.equal(unauthPull.status, 401);

    const pullRes = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/sync/service-requests', {
        headers: { 'X-Gnapika-Sync-Key': syncKey },
      }),
      env
    );
    assert.equal(pullRes.status, 200);
    const pulled = await pullRes.json();
    assert.equal(pulled.bookings.length, 1);
    assert.equal(pulled.bookings[0].erp_category_key, 'INTERACTIVE_PANEL');

    // 7. Push sanitized status update -> visible on customer lookup + cleared from pending queue.
    const pushRes = await worker.fetch(
      new Request('https://gnapikacomputershopee.in/api/v1/sync/service-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Gnapika-Sync-Key': syncKey },
        body: JSON.stringify({
          updates: [{ requestCode: created.requestCode, status: 'READY', publicNote: 'Calibration complete — ready at counter.' }],
        }),
      }),
      env
    );
    assert.equal(pushRes.status, 200);

    const afterStatus = await (
      await worker.fetch(
        new Request(`https://gnapikacomputershopee.in/api/v1/service-status?code=${created.requestCode}&phoneLast4=1414`),
        env
      )
    ).json();
    assert.equal(afterStatus.status, 'READY');
    assert.equal(afterStatus.publicNote, 'Calibration complete — ready at counter.');

    const pullAfter = await (
      await worker.fetch(
        new Request('https://gnapikacomputershopee.in/api/v1/sync/service-requests', {
          headers: { 'X-Gnapika-Sync-Key': syncKey },
        }),
        env
      )
    ).json();
    assert.equal(pullAfter.bookings.length, 0);
  } finally {
    d1.close();
  }
});
