-- Cloudflare D1 Database Schema for Panti Sajadah

-- Table: donations
CREATE TABLE IF NOT EXISTS donations (
  id TEXT PRIMARY KEY,
  order_id TEXT UNIQUE NOT NULL,
  donor_name TEXT NOT NULL,
  donor_email TEXT,
  donor_phone TEXT,
  donor_is_anonymous INTEGER DEFAULT 0,
  amount INTEGER NOT NULL,
  message TEXT,
  campaign_id TEXT DEFAULT 'general',
  status TEXT DEFAULT 'pending', -- pending, settlement, expire, deny, cancel
  payment_type TEXT,
  snap_token TEXT,
  snap_redirect_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast status & campaign lookup
CREATE INDEX IF NOT EXISTS idx_donations_status ON donations(status);
CREATE INDEX IF NOT EXISTS idx_donations_order_id ON donations(order_id);
