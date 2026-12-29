-- Cloudflare D1 schema for public service booking & sanitized status tracking.
-- Strictly holds public booking queue data — core ERP, GST invoices, stock, and
-- accounts stay in Gnapika Desk (Supabase Postgres + local SQLite).

CREATE TABLE IF NOT EXISTS service_bookings (
  id TEXT PRIMARY KEY,
  request_code TEXT NOT NULL UNIQUE,
  idempotency_key TEXT NOT NULL UNIQUE,
  service_id TEXT NOT NULL,
  erp_category_key TEXT NOT NULL,
  service_type TEXT NOT NULL CHECK (service_type IN ('store', 'home')),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  phone_last4 TEXT NOT NULL,
  device_brand_model TEXT,
  issue_summary TEXT NOT NULL,
  preferred_date TEXT,
  address TEXT,
  status TEXT NOT NULL DEFAULT 'RECEIVED' CHECK (
    status IN ('RECEIVED', 'CONFIRMED', 'DIAGNOSING', 'WAITING_PARTS', 'REPAIRING', 'READY', 'DELIVERED', 'CANCELLED')
  ),
  public_note TEXT,
  sync_state TEXT NOT NULL DEFAULT 'PENDING' CHECK (sync_state IN ('PENDING', 'ACKED')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Single-row lookup index for customer status tracking (zero full-table scans).
CREATE INDEX IF NOT EXISTS idx_service_bookings_lookup
  ON service_bookings (request_code, phone_last4);

-- Bounded queue index for Gnapika Desk outbound sync pulls.
CREATE INDEX IF NOT EXISTS idx_service_bookings_sync
  ON service_bookings (sync_state, created_at ASC);

-- Lightweight IP-hash rate limiting table (no raw IP addresses stored).
CREATE TABLE IF NOT EXISTS booking_rate_limits (
  ip_hash TEXT NOT NULL,
  hour_bucket TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (ip_hash, hour_bucket)
);
