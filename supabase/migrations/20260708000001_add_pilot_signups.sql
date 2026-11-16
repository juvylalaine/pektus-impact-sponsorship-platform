-- Create pilot_signups table for Pektus Pilot programme registrations

CREATE TABLE IF NOT EXISTS pilot_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  stakeholder TEXT NOT NULL,
  role TEXT NOT NULL,
  role_other TEXT,
  linkedin_website TEXT,
  location TEXT,
  sports TEXT,
  involvement TEXT[] DEFAULT '{}',
  agree_to_updates BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pilot_signups_email ON pilot_signups(email);
CREATE INDEX IF NOT EXISTS idx_pilot_signups_stakeholder ON pilot_signups(stakeholder);
CREATE INDEX IF NOT EXISTS idx_pilot_signups_created_at ON pilot_signups(created_at);

-- Email subscriptions (footer "Stay updated" form)
CREATE TABLE IF NOT EXISTS email_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  source TEXT DEFAULT 'footer',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_email_subscriptions_email ON email_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_email_subscriptions_created_at ON email_subscriptions(created_at);
