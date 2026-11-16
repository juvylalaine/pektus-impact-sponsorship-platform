-- Tie protected records to verified Supabase Auth users.

ALTER TABLE support_interactions
  ADD COLUMN IF NOT EXISTS sponsor_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_support_interactions_sponsor_user_id
  ON support_interactions(sponsor_user_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_one_per_user
  ON profiles(user_id)
  WHERE user_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_sponsors_one_per_user
  ON sponsors(user_id)
  WHERE user_id IS NOT NULL;

DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own sponsor record" ON sponsors
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own sponsor record" ON sponsors
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Profile owners can view their role details" ON athlete_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = athlete_details.profile_id
      AND profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Profile owners can view their team details" ON team_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = team_details.profile_id
      AND profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Profile owners can view their community details" ON community_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = community_details.profile_id
      AND profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Sponsors can view their own support interactions" ON support_interactions
  FOR SELECT USING (auth.uid() = sponsor_user_id);

CREATE POLICY "Profile owners can view support interactions" ON support_interactions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = support_interactions.profile_id
      AND profiles.user_id = auth.uid()
    )
  );
