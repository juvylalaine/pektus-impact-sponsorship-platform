-- Public sponsor participation is opt-in. Existing sponsor records remain private.

ALTER TABLE sponsors
  ADD COLUMN IF NOT EXISTS profile_visible BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS support_type TEXT,
  ADD COLUMN IF NOT EXISTS resource_types TEXT[] DEFAULT '{}';

CREATE INDEX IF NOT EXISTS idx_sponsors_public_profiles
  ON sponsors(profile_visible, status);

CREATE POLICY "Visible sponsor profiles are publicly readable" ON sponsors
  FOR SELECT USING (profile_visible = true AND status = 'active');

-- Historical signup stores contain personal data and must never be queried directly by browsers.
ALTER TABLE IF EXISTS pilot_signups ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS email_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS kv_store_b5a75c00 ENABLE ROW LEVEL SECURITY;
