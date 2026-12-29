# Cloudflare D1 Activation Guide (Hybrid Public Booking Queue)

This project uses the **long-term hybrid architecture**:
- **Public website (`gnapikacomputershopee.in`):** Cloudflare Workers Static Assets + **Cloudflare D1** (`$0` free tier, never pauses, `7-day` Time Travel backups) for `/book-service` and `/track-service`.
- **Core ERP (`Gnapika Desk`):** Supabase Auth + Supabase Postgres (strict ACID GST/stock/accounts math, portable Postgres) + private Cloudflare R2 (purchase bills, repair attachments, latest `3` SQLite backups; invoice PDFs regenerate on demand).

## Exact 5-Step Setup (Browser / Terminal — Never Paste Secrets in Chat)

1. **Create the free D1 database:**
   ```bash
   npx wrangler d1 create gnapika-bookings
   ```
   Copy the returned `database_id`.

2. **Apply the schema:**
   ```bash
   npx wrangler d1 execute gnapika-bookings --remote --file=./d1/schema.sql
   ```

3. **Bind `DB` in `wrangler.jsonc`:**
   ```jsonc
   {
     "name": "gcs-shop-website",
     "compatibility_date": "2026-12-28",
     "main": "./worker/index.js",
     "assets": {
       "directory": "./dist",
       "not_found_handling": "404-page",
       "binding": "ASSETS"
     },
     "d1_databases": [
       {
         "binding": "DB",
         "database_name": "gnapika-bookings",
         "database_id": "<PASTE-YOUR-DATABASE-ID>"
       }
     ]
   }
   ```

4. **Generate & store a private sync API key hash** (only the SHA-256 hash lives in Cloudflare):
   ```bash
   node -e "const k=require('crypto').randomBytes(32).toString('base64url'); console.log('SYNC_KEY=',k); console.log('SHA256=',require('crypto').createHash('sha256').update(k).digest('hex'));"
   npx wrangler secret put SYNC_API_KEY_SHA256
   npx wrangler secret put RATE_LIMIT_SALT
   ```
   Save `SYNC_KEY` inside Gnapika Desk's local `booking-sync.json` (`0600` permissions) — never commit it to Git or share it in chat.

5. **Verify live:**
   ```bash
   curl https://gnapikacomputershopee.in/api/v1/health
   # Expected: {"ok":true,"d1Configured":true,"syncConfigured":true}
   ```

*(Before Step 1–3 are completed, the site deploys cleanly and `/book-service` / `/track-service` show a helpful fallback directing customers to phone/WhatsApp.)*
