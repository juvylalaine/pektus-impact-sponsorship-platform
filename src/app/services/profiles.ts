import { projectId, publicAnonKey } from "/utils/supabase/info"

export type ExperienceMode = "live" | "demo"
export type ProfileRole = "Individual Athlete" | "Team/Club" | "Community"

export interface ProfileViewModel {
  id: string
  slug: string
  name: string
  sport: string
  level: string
  location: string
  teamClub: string
  description: string
  values: string[]
  supportGoal: string
  communityImpact: string
  role: ProfileRole
  currencyCode: string
  createdAt?: string
  photo?: string
  verified?: boolean
  source?: "canonical" | "legacy"
  travelAmount?: number | null
  equipmentAmount?: number | null
  trainingNutritionAmount?: number | null
  competitionFeesAmount?: number | null
  venueFacilityAmount?: number | null
  travelRaised?: number
  equipmentRaised?: number
  trainingNutritionRaised?: number
  competitionFeesRaised?: number
  venueFacilityRaised?: number
  numberOfAthletes?: number
  coachManagerName?: string
  teamEquipmentAmount?: number | null
  groupTravelAmount?: number | null
  kitsUniformsAmount?: number | null
  coachingStaffCostsAmount?: number | null
  teamEquipmentRaised?: number
  groupTravelRaised?: number
  kitsUniformsRaised?: number
  coachingStaffCostsRaised?: number
  targetGroup?: string
  numberOfParticipants?: number
  organiserName?: string
  venueSpaceRentalAmount?: number | null
  equipmentPoolAmount?: number | null
  coachingSessionsAmount?: number | null
  eventsOutreachAmount?: number | null
  programmeDeliveryAmount?: number | null
  venueSpaceRentalRaised?: number
  equipmentPoolRaised?: number
  coachingSessionsRaised?: number
  eventsOutreachRaised?: number
  programmeDeliveryRaised?: number
}

export interface PublicSponsor {
  id: string
  name: string
  organization_name?: string | null
  sponsor_type?: string | null
  website?: string | null
  preferred_impact_areas?: string[]
  support_type?: string | null
  resource_types?: string[]
}

export interface CommunitySummary {
  stats: {
    foundingContributors: number
    athletes: number
    sponsors: number
  }
  sponsors: PublicSponsor[]
}

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2`
const REST_BASE = `https://${projectId}.supabase.co/rest/v1`

const amountLabels: Record<string, string> = {
  travel_amount: "Travel",
  equipment_amount: "Equipment",
  training_nutrition_amount: "Training & Nutrition",
  competition_fees_amount: "Competition Fees",
  venue_facility_amount: "Venue/Facility",
  team_equipment_amount: "Team Equipment",
  group_travel_amount: "Group Travel",
  kits_uniforms_amount: "Kits/Uniforms",
  coaching_staff_costs_amount: "Coaching Staff",
  venue_space_rental_amount: "Venue Rental",
  equipment_pool_amount: "Equipment Pool",
  coaching_sessions_amount: "Coaching Sessions",
  events_outreach_amount: "Events/Outreach",
  programme_delivery_amount: "Programme Delivery",
}

export function mapApiProfile(data: any): ProfileViewModel {
  const supportGoal = Object.entries(amountLabels)
    .filter(([key]) => Number(data[key]) > 0)
    .map(([key]) => amountLabels[key])
    .join(" • ")

  return {
    id: data.id,
    slug: data.slug,
    name: data.name,
    sport: data.sport || "Multi-sport",
    level: data.level || "Grassroots",
    location: data.location || "United Kingdom",
    teamClub: data.team_club || "",
    description: data.story || "Building opportunity and impact through sport.",
    values: data.impact_areas || [],
    supportGoal,
    communityImpact:
      data.community_impact_details ||
      data.community_impact ||
      "Building community through sport.",
    role: data.role || "Individual Athlete",
    currencyCode: data.currency_code || "GBP",
    createdAt: data.submittedAt || data.submitted_at || data.created_at,
    verified: !!data.verified,
    source: "canonical",
    travelAmount: data.travel_amount,
    equipmentAmount: data.equipment_amount,
    trainingNutritionAmount: data.training_nutrition_amount,
    competitionFeesAmount: data.competition_fees_amount,
    venueFacilityAmount: data.venue_facility_amount,
    travelRaised: Number(data.travel_raised || 0),
    equipmentRaised: Number(data.equipment_raised || 0),
    trainingNutritionRaised: Number(data.training_nutrition_raised || 0),
    competitionFeesRaised: Number(data.competition_fees_raised || 0),
    venueFacilityRaised: Number(data.venue_facility_raised || 0),
    numberOfAthletes: data.number_of_athletes,
    coachManagerName: data.coach_manager_name,
    teamEquipmentAmount: data.team_equipment_amount,
    groupTravelAmount: data.group_travel_amount,
    kitsUniformsAmount: data.kits_uniforms_amount,
    coachingStaffCostsAmount: data.coaching_staff_costs_amount,
    teamEquipmentRaised: Number(data.team_equipment_raised || 0),
    groupTravelRaised: Number(data.group_travel_raised || 0),
    kitsUniformsRaised: Number(data.kits_uniforms_raised || 0),
    coachingStaffCostsRaised: Number(data.coaching_staff_costs_raised || 0),
    targetGroup: data.target_group,
    numberOfParticipants: data.number_of_participants,
    organiserName: data.organiser_name,
    venueSpaceRentalAmount: data.venue_space_rental_amount,
    equipmentPoolAmount: data.equipment_pool_amount,
    coachingSessionsAmount: data.coaching_sessions_amount,
    eventsOutreachAmount: data.events_outreach_amount,
    programmeDeliveryAmount: data.programme_delivery_amount,
    venueSpaceRentalRaised: Number(data.venue_space_rental_raised || 0),
    equipmentPoolRaised: Number(data.equipment_pool_raised || 0),
    coachingSessionsRaised: Number(data.coaching_sessions_raised || 0),
    eventsOutreachRaised: Number(data.events_outreach_raised || 0),
    programmeDeliveryRaised: Number(data.programme_delivery_raised || 0),
  }
}

async function publicRequest(path: string) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { Authorization: `Bearer ${publicAnonKey}` },
  })
  const result = await response.json()
  if (!response.ok || !result.success)
    throw new Error(result.error || "Unable to load profiles")
  return result
}

export async function fetchPublicProfiles(): Promise<ProfileViewModel[]> {
  const [canonicalResult, legacyResult] = await Promise.allSettled([
    publicRequest("/athletes"),
    fetchLegacyVisibleProfiles(),
  ])
  if (
    canonicalResult.status === "rejected" &&
    legacyResult.status === "rejected"
  ) {
    throw canonicalResult.reason
  }

  const canonical =
    canonicalResult.status === "fulfilled"
      ? (canonicalResult.value.athletes || []).map(mapApiProfile)
      : []
  const legacy = legacyResult.status === "fulfilled" ? legacyResult.value : []
  const bySlug = new Map<string, ProfileViewModel>()
  ;[...legacy, ...canonical].forEach((profile) =>
    bySlug.set(profile.slug, profile),
  )
  return Array.from(bySlug.values())
}

export async function fetchCommunitySummary(): Promise<CommunitySummary> {
  const result = await publicRequest("/community")
  const stats = result.stats || {}
  const athletes = Number(stats.athletes ?? stats.publishedProfiles ?? 0)
  const sponsors = Number(stats.sponsors ?? 0)
  const pilotSignups = Number(stats.pilotContributors ?? 0)

  return {
    stats: {
      athletes,
      sponsors,
      foundingContributors: Number(
        stats.foundingContributors ?? athletes + sponsors + pilotSignups,
      ),
    },
    sponsors: result.sponsors || [],
  }
}

export async function fetchPublicProfileBySlug(
  slug: string,
): Promise<ProfileViewModel | null> {
  try {
    const result = await publicRequest(
      `/athletes/slug/${encodeURIComponent(slug)}`,
    )
    return mapApiProfile(result.athlete)
  } catch (error: any) {
    if (String(error?.message).toLowerCase().includes("not found")) {
      const legacy = await fetchLegacyVisibleProfiles()
      return legacy.find((profile) => profile.slug === slug) || null
    }
    throw error
  }
}

async function legacyRequest(path: string) {
  const response = await fetch(`${REST_BASE}${path}`, {
    headers: {
      apikey: publicAnonKey,
      Authorization: `Bearer ${publicAnonKey}`,
    },
  })
  if (!response.ok)
    throw new Error("Legacy profiles are no longer directly available")
  return response.json()
}

async function fetchLegacyVisibleProfiles(): Promise<ProfileViewModel[]> {
  const fields = [
    "id",
    "slug",
    "name",
    "sport",
    "level",
    "location",
    "team_club",
    "story",
    "role",
    "community_impact",
    "community_impact_details",
    "created_at",
    "verified",
    "travel_amount",
    "equipment_amount",
    "training_nutrition_amount",
    "competition_fees_amount",
  ].join(",")
  const [athletes, impactAreas] = await Promise.all([
    legacyRequest(
      `/athletes?select=${fields}&profile_visible=eq.true&order=created_at.asc`,
    ),
    legacyRequest("/athlete_impact_areas?select=athlete_id,impact_area"),
  ])
  const valuesByAthlete = new Map<string, string[]>()
  ;(impactAreas || []).forEach((row: any) => {
    valuesByAthlete.set(row.athlete_id, [
      ...(valuesByAthlete.get(row.athlete_id) || []),
      row.impact_area,
    ])
  })

  return (athletes || []).map((athlete: any) => {
    const currencyCode = /philippines|manila/i.test(athlete.location || "")
      ? "PHP"
      : "GBP"
    return {
      id: athlete.id,
      slug: athlete.slug,
      name: athlete.name,
      sport: athlete.sport || "Multi-sport",
      level: athlete.level || "Grassroots",
      location: athlete.location || "United Kingdom",
      teamClub: athlete.team_club === "N/A" ? "" : athlete.team_club || "",
      description: athlete.story || "Building opportunity through sport.",
      values: valuesByAthlete.get(athlete.id) || [],
      supportGoal: [
        Number(athlete.travel_amount) > 0 && "Travel",
        Number(athlete.equipment_amount) > 0 && "Equipment",
        Number(athlete.training_nutrition_amount) > 0 && "Training & Nutrition",
        Number(athlete.competition_fees_amount) > 0 && "Competition Fees",
      ]
        .filter(Boolean)
        .join(" • "),
      communityImpact:
        athlete.community_impact_details ||
        athlete.community_impact ||
        "Building community through sport.",
      role: "Individual Athlete" as const,
      currencyCode,
      createdAt: athlete.created_at,
      verified: !!athlete.verified,
      source: "legacy" as const,
      travelAmount: athlete.travel_amount,
      equipmentAmount: athlete.equipment_amount,
      trainingNutritionAmount: athlete.training_nutrition_amount,
      competitionFeesAmount: athlete.competition_fees_amount,
      travelRaised: 0,
      equipmentRaised: 0,
      trainingNutritionRaised: 0,
      competitionFeesRaised: 0,
    }
  })
}

export async function fetchOwnedProfile(
  accessToken: string,
): Promise<ProfileViewModel | null> {
  const response = await fetch(`${API_BASE}/me/profile`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (response.status === 404) return null
  const result = await response.json()
  if (!response.ok || !result.success)
    throw new Error(result.error || "Unable to load your profile")
  return mapApiProfile(result.athlete)
}

export function profileRoute(
  profile: Pick<ProfileViewModel, "role" | "slug">,
  demo = false,
) {
  const prefix =
    profile.role === "Team/Club"
      ? "t"
      : profile.role === "Community"
        ? "c"
        : "a"
  return `${demo ? "/demo" : ""}/${prefix}/${profile.slug}`
}

export function profileTotals(profile: ProfileViewModel) {
  const pairs =
    profile.role === "Team/Club"
      ? [
          [profile.venueFacilityAmount, profile.venueFacilityRaised],
          [profile.teamEquipmentAmount, profile.teamEquipmentRaised],
          [profile.competitionFeesAmount, profile.competitionFeesRaised],
          [profile.groupTravelAmount, profile.groupTravelRaised],
          [profile.kitsUniformsAmount, profile.kitsUniformsRaised],
          [profile.coachingStaffCostsAmount, profile.coachingStaffCostsRaised],
        ]
      : profile.role === "Community"
        ? [
            [profile.venueSpaceRentalAmount, profile.venueSpaceRentalRaised],
            [profile.equipmentPoolAmount, profile.equipmentPoolRaised],
            [profile.coachingSessionsAmount, profile.coachingSessionsRaised],
            [profile.eventsOutreachAmount, profile.eventsOutreachRaised],
            [profile.programmeDeliveryAmount, profile.programmeDeliveryRaised],
          ]
        : [
            [profile.travelAmount, profile.travelRaised],
            [profile.equipmentAmount, profile.equipmentRaised],
            [profile.trainingNutritionAmount, profile.trainingNutritionRaised],
            [profile.competitionFeesAmount, profile.competitionFeesRaised],
            [profile.venueFacilityAmount, profile.venueFacilityRaised],
          ]

  return pairs.reduce(
    (totals, [goal, raised]) => ({
      goal: totals.goal + Number(goal || 0),
      raised: totals.raised + Number(raised || 0),
    }),
    { goal: 0, raised: 0 },
  )
}

export function profileSupportStatus(
  profile: ProfileViewModel,
): "Open for Support" | "Fully Funded" {
  const totals = profileTotals(profile)
  return totals.goal > 0 && totals.raised >= totals.goal
    ? "Fully Funded"
    : "Open for Support"
}
