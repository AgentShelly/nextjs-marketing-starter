-- ================================================================
-- Marketing Starter — Database Schema
-- Run this once in your Neon SQL editor to create the tables.
-- ================================================================

-- Contacts: stores inquiry form submissions
CREATE TABLE IF NOT EXISTS contacts (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)    NOT NULL,
  email       VARCHAR(255)    NOT NULL,
  phone       VARCHAR(50),
  message     TEXT            NOT NULL,
  subject     VARCHAR(255),
  created_at  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contacts_email     ON contacts (email);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts (created_at DESC);
