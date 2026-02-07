CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  departure_date DATE NOT NULL,
  arrival_date DATE NOT NULL,
  classes TEXT[] NOT NULL,
  status TEXT NOT NULL DEFAULT 'queued',
  result_payload JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quote_events (
  id BIGSERIAL PRIMARY KEY,
  quote_id UUID REFERENCES quotes(id),
  status TEXT NOT NULL,
  message TEXT,
  at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS quotes_unique_idx
  ON quotes (origin, destination, departure_date, arrival_date, classes);
