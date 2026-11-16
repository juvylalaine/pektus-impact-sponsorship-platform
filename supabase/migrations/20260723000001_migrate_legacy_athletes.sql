-- Move explicitly visible legacy athlete records into the canonical profile model.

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
  athlete.slug,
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
WHERE athlete.profile_visible = true
ON CONFLICT (slug) DO NOTHING;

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
WHERE EXISTS (SELECT 1 FROM profiles profile WHERE profile.id = athlete.id)
ON CONFLICT (profile_id) DO NOTHING;

-- Legacy tables contain emails and consent fields. They must only be read by trusted server code.
ALTER TABLE athletes ENABLE ROW LEVEL SECURITY;
ALTER TABLE athlete_impact_areas ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE athletes FROM anon, authenticated;
REVOKE ALL ON TABLE athlete_impact_areas FROM anon, authenticated;
