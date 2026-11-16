/**
 * One-time migration runner
 * Run this once to create the database schema
 */

import { createClient } from "npm:@supabase/supabase-js@2"

const supabaseUrl = Deno.env.get("SUPABASE_URL")!
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const migrationSQL = `
-- Create profiles schema for Pektus Impact Sponsorship Platform
-- This migration creates a normalized database structure for athletes, teams, and community programmes

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- CORE PROFILES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS profiles (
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
CREATE INDEX IF NOT EXISTS idx_profiles_role_type ON profiles(role_type);
CREATE INDEX IF NOT EXISTS idx_profiles_slug ON profiles(slug);
CREATE INDEX IF NOT EXISTS idx_profiles_status ON profiles(status);
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON profiles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_impact_areas ON profiles USING GIN(impact_areas);

-- ============================================================================
-- ATHLETE DETAILS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS athlete_details (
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
-- ============================================================================
CREATE TABLE IF NOT EXISTS team_details (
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
-- ============================================================================
CREATE TABLE IF NOT EXISTS community_details (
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
-- ============================================================================
CREATE TABLE IF NOT EXISTS sponsors (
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

CREATE INDEX IF NOT EXISTS idx_sponsors_email ON sponsors(email);
CREATE INDEX IF NOT EXISTS idx_sponsors_status ON sponsors(status);

-- ============================================================================
-- SUPPORT INTERACTIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS support_interactions (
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

CREATE INDEX IF NOT EXISTS idx_support_interactions_profile ON support_interactions(profile_id);
CREATE INDEX IF NOT EXISTS idx_support_interactions_sponsor ON support_interactions(sponsor_id);
CREATE INDEX IF NOT EXISTS idx_support_interactions_status ON support_interactions(status);
CREATE INDEX IF NOT EXISTS idx_support_interactions_created_at ON support_interactions(created_at DESC);

-- ============================================================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers to all tables
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_athlete_details_updated_at ON athlete_details;
CREATE TRIGGER update_athlete_details_updated_at BEFORE UPDATE ON athlete_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_team_details_updated_at ON team_details;
CREATE TRIGGER update_team_details_updated_at BEFORE UPDATE ON team_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_community_details_updated_at ON community_details;
CREATE TRIGGER update_community_details_updated_at BEFORE UPDATE ON community_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_sponsors_updated_at ON sponsors;
CREATE TRIGGER update_sponsors_updated_at BEFORE UPDATE ON sponsors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_support_interactions_updated_at ON support_interactions;
CREATE TRIGGER update_support_interactions_updated_at BEFORE UPDATE ON support_interactions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE athlete_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_interactions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Service role can manage all profiles" ON profiles;
DROP POLICY IF EXISTS "Athlete details viewable for visible profiles" ON athlete_details;
DROP POLICY IF EXISTS "Service role can manage athlete details" ON athlete_details;
DROP POLICY IF EXISTS "Team details viewable for visible profiles" ON team_details;
DROP POLICY IF EXISTS "Service role can manage team details" ON team_details;
DROP POLICY IF EXISTS "Community details viewable for visible profiles" ON community_details;
DROP POLICY IF EXISTS "Service role can manage community details" ON community_details;
DROP POLICY IF EXISTS "Service role can manage sponsors" ON sponsors;
DROP POLICY IF EXISTS "Service role can manage support interactions" ON support_interactions;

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
`

export async function runMigration() {
  try {
    console.log("Starting database migration...")

    // Execute the migration SQL
    const { error } = await supabase.rpc("exec_sql", { sql: migrationSQL })

    if (error) {
      console.error("Migration failed:", error)
      throw error
    }

    console.log("✅ Migration completed successfully!")
    console.log(
      "Tables created: profiles, athlete_details, team_details, community_details, sponsors, support_interactions",
    )

    return { success: true }
  } catch (error) {
    console.error("Error running migration:", error)
    throw error
  }
}

// Run if this file is executed directly
if (import.meta.main) {
  await runMigration()
}
