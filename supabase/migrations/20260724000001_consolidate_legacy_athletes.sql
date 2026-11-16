-- Consolidate every remaining legacy athlete into the canonical profile model.
-- Source rows are retained for rollback/audit, but all application writes use
-- profiles + athlete_details and legacy tables are inaccessible to browsers.

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS verified BOOLEAN NOT NULL DEFAULT false;

INSERT INTO profiles (
  id,
  slug,
  role_type,
  name,
  email,
  sport,
  level,
  location,
  story,
  currency_code,
  impact_areas,
  community_impact,
  community_impact_details,
  information_accurate,
  agree_to_terms,
  profile_visible,
  share_updates,
  status,
  verified,
  submitted_at,
  created_at,
  updated_at
)
SELECT
  athlete.id,
  CASE
    WHEN EXISTS (
      SELECT 1
      FROM profiles existing
      WHERE existing.slug = athlete.slug
        AND existing.id <> athlete.id
    )
      THEN athlete.slug || '-legacy-' || LEFT(athlete.id::text, 8)
    ELSE athlete.slug
  END,
  'athlete',
  athlete.name,
  athlete.email,
  athlete.sport,
  athlete.level,
  athlete.location,
  athlete.story,
  CASE
    WHEN athlete.location ILIKE '%Philippines%' OR athlete.location ILIKE '%Manila%' THEN 'PHP'
    ELSE 'GBP'
  END,
  COALESCE((
    SELECT array_agg(area.impact_area ORDER BY area.impact_area)
    FROM athlete_impact_areas area
    WHERE area.athlete_id = athlete.id
  ), '{}'),
  CASE
    WHEN athlete.community_impact IN ('Yes', 'Not yet', 'No') THEN athlete.community_impact
    ELSE NULL
  END,
  athlete.community_impact_details,
  COALESCE(athlete.information_accurate, false),
  COALESCE(athlete.agree_to_terms, false),
  COALESCE(athlete.profile_visible, false),
  COALESCE(athlete.share_updates, false),
  'active',
  COALESCE(athlete.verified, false),
  athlete.created_at,
  athlete.created_at,
  athlete.created_at
FROM athletes athlete
WHERE NOT EXISTS (
  SELECT 1
  FROM profiles existing
  WHERE existing.id = athlete.id
)
ON CONFLICT DO NOTHING;

INSERT INTO athlete_details (
  profile_id,
  team_club,
  travel_amount,
  equipment_amount,
  training_nutrition_amount,
  competition_fees_amount,
  created_at,
  updated_at
)
SELECT
  athlete.id,
  athlete.team_club,
  athlete.travel_amount,
  athlete.equipment_amount,
  athlete.training_nutrition_amount,
  athlete.competition_fees_amount,
  athlete.created_at,
  athlete.created_at
FROM athletes athlete
JOIN profiles profile
  ON profile.id = athlete.id
 AND profile.role_type = 'athlete'
ON CONFLICT (profile_id) DO NOTHING;

ALTER TABLE athletes ENABLE ROW LEVEL SECURITY;
ALTER TABLE athlete_impact_areas ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE athletes FROM anon, authenticated;
REVOKE ALL ON TABLE athlete_impact_areas FROM anon, authenticated;

-- These helper views contain canonical data, including private fields. Server
-- code may use them, but browser clients must go through privacy-safe APIs.
ALTER VIEW IF EXISTS athlete_profiles_complete SET (security_invoker = true);
ALTER VIEW IF EXISTS team_profiles_complete SET (security_invoker = true);
ALTER VIEW IF EXISTS community_profiles_complete SET (security_invoker = true);

REVOKE ALL ON TABLE athlete_profiles_complete FROM anon, authenticated;
REVOKE ALL ON TABLE team_profiles_complete FROM anon, authenticated;
REVOKE ALL ON TABLE community_profiles_complete FROM anon, authenticated;

COMMENT ON TABLE athletes IS
  'Legacy read-only athlete store. Canonical records live in profiles and athlete_details.';
COMMENT ON VIEW athlete_profiles_complete IS
  'Canonical athlete read model over profiles and athlete_details; server access only.';
