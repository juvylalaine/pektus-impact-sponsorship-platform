-- Create profiles schema for Pektus Impact Sponsorship Platform
-- This migration creates a normalized database structure for athletes, teams, and community programmes

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- CORE PROFILES TABLE
-- Shared data across all profile types (athletes, teams, communities)
-- ============================================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  role_type TEXT NOT NULL CHECK (role_type IN ('athlete', 'team', 'community')),

  -- Basic Information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  sport TEXT,
  level TEXT CHECK (level IN ('Grassroots', 'Amateur', 'Semi-pro', 'Professional')),
  location TEXT,

  -- Story and Impact
  story TEXT,
  currency_code TEXT DEFAULT 'GBP',
  impact_areas TEXT[] DEFAULT '{}',
  community_impact TEXT CHECK (community_impact IN ('Yes', 'Not yet', 'No')),
  community_impact_details TEXT,

  -- Consent and Status
  information_accurate BOOLEAN DEFAULT false,
  agree_to_terms BOOLEAN DEFAULT false,
  profile_visible BOOLEAN DEFAULT true,
  share_updates BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'suspended', 'archived')),

  -- Timestamps
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_profiles_role_type ON profiles(role_type);
CREATE INDEX idx_profiles_slug ON profiles(slug);
CREATE INDEX idx_profiles_status ON profiles(status);
CREATE INDEX idx_profiles_created_at ON profiles(created_at DESC);
CREATE INDEX idx_profiles_impact_areas ON profiles USING GIN(impact_areas);

-- ============================================================================
-- ATHLETE DETAILS TABLE
-- Specific data for individual athletes
-- ============================================================================
CREATE TABLE athlete_details (
  profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,

  -- Athlete-specific info
  team_club TEXT,

  -- Support goals (amounts in local currency)
  travel_amount DECIMAL(10, 2),
  equipment_amount DECIMAL(10, 2),
  training_nutrition_amount DECIMAL(10, 2),
  competition_fees_amount DECIMAL(10, 2),
  venue_facility_amount DECIMAL(10, 2),

  -- Tracking raised amounts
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
-- Specific data for teams and clubs
-- ============================================================================
CREATE TABLE team_details (
  profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,

  -- Team-specific info
  number_of_athletes INTEGER,
  coach_manager_name TEXT,

  -- Support goals (amounts in local currency)
  venue_facility_amount DECIMAL(10, 2),
  team_equipment_amount DECIMAL(10, 2),
  competition_fees_amount DECIMAL(10, 2),
  group_travel_amount DECIMAL(10, 2),
  kits_uniforms_amount DECIMAL(10, 2),
  coaching_staff_costs_amount DECIMAL(10, 2),

  -- Tracking raised amounts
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
-- Specific data for community programmes
-- ============================================================================
CREATE TABLE community_details (
  profile_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,

  -- Community-specific info
  target_group TEXT,
  number_of_participants INTEGER,
  organiser_name TEXT,

  -- Support goals (amounts in local currency)
  venue_space_rental_amount DECIMAL(10, 2),
  equipment_pool_amount DECIMAL(10, 2),
  coaching_sessions_amount DECIMAL(10, 2),
  events_outreach_amount DECIMAL(10, 2),
  programme_delivery_amount DECIMAL(10, 2),

  -- Tracking raised amounts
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
-- For organizations and individuals providing support
-- ============================================================================
CREATE TABLE sponsors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Sponsor information
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  organization_name TEXT,
  sponsor_type TEXT CHECK (sponsor_type IN ('individual', 'business', 'organization')),

  -- Contact and preferences
  phone TEXT,
  website TEXT,
  preferred_impact_areas TEXT[] DEFAULT '{}',
  budget_range TEXT,

  -- Status
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'suspended')),

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_sponsors_email ON sponsors(email);
CREATE INDEX idx_sponsors_status ON sponsors(status);

-- ============================================================================
-- SUPPORT INTERACTIONS TABLE
-- Tracks sponsor interest and support commitments
-- ============================================================================
CREATE TABLE support_interactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Relationships
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  sponsor_id UUID REFERENCES sponsors(id) ON DELETE SET NULL,
  sponsor_email TEXT NOT NULL,

  -- Support details
  amount DECIMAL(10, 2) NOT NULL,
  category TEXT NOT NULL,
  message TEXT,
  interaction_type TEXT DEFAULT 'interest' CHECK (interaction_type IN ('interest', 'committed', 'completed')),

  -- Status tracking
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_support_interactions_profile ON support_interactions(profile_id);
CREATE INDEX idx_support_interactions_sponsor ON support_interactions(sponsor_id);
CREATE INDEX idx_support_interactions_status ON support_interactions(status);
CREATE INDEX idx_support_interactions_created_at ON support_interactions(created_at DESC);

-- ============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- Automatically updates the updated_at timestamp
-- ============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to all tables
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
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Protect data access at the database level
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE athlete_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_interactions ENABLE ROW LEVEL SECURITY;

-- Profiles: Public read access for active/visible profiles
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (profile_visible = true AND status = 'active');

-- Profiles: Service role can do everything
CREATE POLICY "Service role can manage all profiles" ON profiles
  FOR ALL USING (auth.role() = 'service_role');

-- Athlete details: Readable if parent profile is visible
CREATE POLICY "Athlete details viewable for visible profiles" ON athlete_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = athlete_details.profile_id
      AND profiles.profile_visible = true
      AND profiles.status = 'active'
    )
  );

CREATE POLICY "Service role can manage athlete details" ON athlete_details
  FOR ALL USING (auth.role() = 'service_role');

-- Team details: Readable if parent profile is visible
CREATE POLICY "Team details viewable for visible profiles" ON team_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = team_details.profile_id
      AND profiles.profile_visible = true
      AND profiles.status = 'active'
    )
  );

CREATE POLICY "Service role can manage team details" ON team_details
  FOR ALL USING (auth.role() = 'service_role');

-- Community details: Readable if parent profile is visible
CREATE POLICY "Community details viewable for visible profiles" ON community_details
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = community_details.profile_id
      AND profiles.profile_visible = true
      AND profiles.status = 'active'
    )
  );

CREATE POLICY "Service role can manage community details" ON community_details
  FOR ALL USING (auth.role() = 'service_role');

-- Sponsors: Only service role access
CREATE POLICY "Service role can manage sponsors" ON sponsors
  FOR ALL USING (auth.role() = 'service_role');

-- Support interactions: Only service role access
CREATE POLICY "Service role can manage support interactions" ON support_interactions
  FOR ALL USING (auth.role() = 'service_role');

-- ============================================================================
-- HELPER VIEWS
-- Convenient queries for common use cases
-- ============================================================================

-- View: Complete athlete profiles with details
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

-- View: Complete team profiles with details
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

-- View: Complete community profiles with details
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

-- ============================================================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================================================

COMMENT ON TABLE profiles IS 'Core profiles table for athletes, teams, and community programmes';
COMMENT ON TABLE athlete_details IS 'Individual athlete-specific information and support goals';
COMMENT ON TABLE team_details IS 'Team and club-specific information and support goals';
COMMENT ON TABLE community_details IS 'Community programme-specific information and support goals';
COMMENT ON TABLE sponsors IS 'Organizations and individuals providing sponsorship support';
COMMENT ON TABLE support_interactions IS 'Track sponsor interest and support commitments';
