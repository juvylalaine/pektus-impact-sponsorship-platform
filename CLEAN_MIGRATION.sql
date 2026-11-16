-- Clean migration for Pektus (handles existing schema)
-- Drop existing objects if they exist
DROP VIEW IF EXISTS athlete_profiles_complete CASCADE;
DROP VIEW IF EXISTS team_profiles_complete CASCADE;
DROP VIEW IF EXISTS community_profiles_complete CASCADE;

DROP TABLE IF EXISTS support_interactions CASCADE;
DROP TABLE IF EXISTS sponsors CASCADE;
DROP TABLE IF EXISTS community_details CASCADE;
DROP TABLE IF EXISTS team_details CASCADE;
DROP TABLE IF EXISTS athlete_details CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

DROP FUNCTION IF EXISTS update_updated_at_column CASCADE;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- CORE PROFILES TABLE
-- ============================================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  role_type TEXT NOT NULL CHECK (role_type IN ('athlete', 'team', 'community')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  sport TEXT,
  level TEXT CHECK (level IN ('Grassroots', 'Amateur', 'Semi-pro', 'Professional')),
  location TEXT,
  story TEXT,
  currency_code TEXT DEFAULT 'GBP',
  impact_areas TEXT[] DEFAULT '{}',
  community_impact TEXT CHECK (community_impact IN ('Yes', 'Not yet', 'No')),
  community_impact_details TEXT,
  information_accurate BOOLEAN DEFAULT false,
  agree_to_terms BOOLEAN DEFAULT false,
  profile_visible BOOLEAN DEFAULT true,
  share_updates BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'suspended', 'archived')),
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_profiles_role_type ON profiles(role_type);
CREATE INDEX idx_profiles_slug ON profiles(slug);
CREATE INDEX idx_profiles_status ON profiles(status);
CREATE INDEX idx_profiles_created_at ON profiles(created_at DESC);
CREATE INDEX idx_profiles_impact_areas ON profiles USING GIN(impact_areas);

-- ============================================================================
-- ATHLETE DETAILS TABLE
-- ============================================================================
CREATE TABLE athlete_details (
  profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  team_club TEXT,
  travel_amount DECIMAL(10, 2),
  equipment_amount DECIMAL(10, 2),
  training_nutrition_amount DECIMAL(10, 2),
  competition_fees_amount DECIMAL(10, 2),
  venue_facility_amount DECIMAL(10, 2),
  travel_raised DECIMAL(10, 2) DEFAULT 0,
  equipment_raised DECIMAL(10, 2) DEFAULT 0,
  training_nutrition_raised DECIMAL(10, 2) DEFAULT 0,
  competition_fees_raised DECIMAL(10, 2) DEFAULT 0,
  venue_facility_raised DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- TEAM DETAILS TABLE
-- ============================================================================
CREATE TABLE team_details (
  profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  number_of_athletes INTEGER,
  coach_manager_name TEXT,
  venue_facility_amount DECIMAL(10, 2),
  team_equipment_amount DECIMAL(10, 2),
  competition_fees_amount DECIMAL(10, 2),
  group_travel_amount DECIMAL(10, 2),
  kits_uniforms_amount DECIMAL(10, 2),
  coaching_staff_costs_amount DECIMAL(10, 2),
  venue_facility_raised DECIMAL(10, 2) DEFAULT 0,
  team_equipment_raised DECIMAL(10, 2) DEFAULT 0,
  competition_fees_raised DECIMAL(10, 2) DEFAULT 0,
  group_travel_raised DECIMAL(10, 2) DEFAULT 0,
  kits_uniforms_raised DECIMAL(10, 2) DEFAULT 0,
  coaching_staff_costs_raised DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- COMMUNITY DETAILS TABLE
-- ============================================================================
CREATE TABLE community_details (
  profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  target_group TEXT,
  number_of_participants INTEGER,
  organiser_name TEXT,
  venue_space_rental_amount DECIMAL(10, 2),
  equipment_pool_amount DECIMAL(10, 2),
  coaching_sessions_amount DECIMAL(10, 2),
  events_outreach_amount DECIMAL(10, 2),
  programme_delivery_amount DECIMAL(10, 2),
  venue_space_rental_raised DECIMAL(10, 2) DEFAULT 0,
  equipment_pool_raised DECIMAL(10, 2) DEFAULT 0,
  coaching_sessions_raised DECIMAL(10, 2) DEFAULT 0,
  events_outreach_raised DECIMAL(10, 2) DEFAULT 0,
  programme_delivery_raised DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- SPONSORS TABLE
-- ============================================================================
CREATE TABLE sponsors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  organization_name TEXT,
  sponsor_type TEXT CHECK (sponsor_type IN ('individual', 'business', 'organization')),
  phone TEXT,
  website TEXT,
  preferred_impact_areas TEXT[] DEFAULT '{}',
  budget_range TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'suspended')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_sponsors_email ON sponsors(email);
CREATE INDEX idx_sponsors_status ON sponsors(status);

-- ============================================================================
-- SUPPORT INTERACTIONS TABLE
-- ============================================================================
CREATE TABLE support_interactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  sponsor_id UUID REFERENCES sponsors(id) ON DELETE SET NULL,
  sponsor_email TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  category TEXT NOT NULL,
  message TEXT,
  interaction_type TEXT DEFAULT 'interest' CHECK (interaction_type IN ('interest', 'committed', 'completed')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_support_interactions_profile ON support_interactions(profile_id);
CREATE INDEX idx_support_interactions_sponsor ON support_interactions(sponsor_id);
CREATE INDEX idx_support_interactions_status ON support_interactions(status);
CREATE INDEX idx_support_interactions_created_at ON support_interactions(created_at DESC);

-- ============================================================================
-- TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_athlete_details_updated_at BEFORE UPDATE ON athlete_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_team_details_updated_at BEFORE UPDATE ON team_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_community_details_updated_at BEFORE UPDATE ON community_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sponsors_updated_at BEFORE UPDATE ON sponsors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_support_interactions_updated_at BEFORE UPDATE ON support_interactions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE athlete_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_interactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles viewable" ON profiles
  FOR SELECT USING (profile_visible = true AND status = 'active');

CREATE POLICY "Service role full access profiles" ON profiles
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Athlete details viewable" ON athlete_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = athlete_details.profile_id
      AND profiles.profile_visible = true
      AND profiles.status = 'active'
    )
  );

CREATE POLICY "Service role full access athlete_details" ON athlete_details
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Team details viewable" ON team_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = team_details.profile_id
      AND profiles.profile_visible = true
      AND profiles.status = 'active'
    )
  );

CREATE POLICY "Service role full access team_details" ON team_details
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Community details viewable" ON community_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = community_details.profile_id
      AND profiles.profile_visible = true
      AND profiles.status = 'active'
    )
  );

CREATE POLICY "Service role full access community_details" ON community_details
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access sponsors" ON sponsors
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access support_interactions" ON support_interactions
  FOR ALL USING (auth.role() = 'service_role');

-- ============================================================================
-- HELPER VIEWS
-- ============================================================================
CREATE VIEW athlete_profiles_complete AS
SELECT
  p.*,
  ad.team_club,
  ad.travel_amount,
  ad.equipment_amount,
  ad.training_nutrition_amount,
  ad.competition_fees_amount,
  ad.venue_facility_amount,
  ad.travel_raised,
  ad.equipment_raised,
  ad.training_nutrition_raised,
  ad.competition_fees_raised,
  ad.venue_facility_raised
FROM profiles p
LEFT JOIN athlete_details ad ON p.id = ad.profile_id
WHERE p.role_type = 'athlete';

CREATE VIEW team_profiles_complete AS
SELECT
  p.*,
  td.number_of_athletes,
  td.coach_manager_name,
  td.venue_facility_amount,
  td.team_equipment_amount,
  td.competition_fees_amount,
  td.group_travel_amount,
  td.kits_uniforms_amount,
  td.coaching_staff_costs_amount,
  td.venue_facility_raised,
  td.team_equipment_raised,
  td.competition_fees_raised,
  td.group_travel_raised,
  td.kits_uniforms_raised,
  td.coaching_staff_costs_raised
FROM profiles p
LEFT JOIN team_details td ON p.id = td.profile_id
WHERE p.role_type = 'team';

CREATE VIEW community_profiles_complete AS
SELECT
  p.*,
  cd.target_group,
  cd.number_of_participants,
  cd.organiser_name,
  cd.venue_space_rental_amount,
  cd.equipment_pool_amount,
  cd.coaching_sessions_amount,
  cd.events_outreach_amount,
  cd.programme_delivery_amount,
  cd.venue_space_rental_raised,
  cd.equipment_pool_raised,
  cd.coaching_sessions_raised,
  cd.events_outreach_raised,
  cd.programme_delivery_raised
FROM profiles p
LEFT JOIN community_details cd ON p.id = cd.profile_id
WHERE p.role_type = 'community';
