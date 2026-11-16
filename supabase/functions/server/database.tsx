/**
 * Database helper functions for Pektus
 * Provides type-safe database operations using Supabase Postgres
 */

import { createClient } from "jsr:@supabase/supabase-js@2.49.8"

// Get Supabase credentials from environment
const supabaseUrl = Deno.env.get("SUPABASE_URL")!
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!

// Create Supabase client with service role (bypasses RLS)
export const supabase = createClient(supabaseUrl, supabaseServiceKey)

// ============================================================================
// PROFILE OPERATIONS
// ============================================================================

export interface CreateProfileData {
  user_id: string
  slug: string
  role_type: "athlete" | "team" | "community"
  name: string
  email: string
  sport?: string
  level?: string
  location?: string
  story?: string
  currency_code?: string
  impact_areas?: string[]
  community_impact?: string
  community_impact_details?: string
  information_accurate: boolean
  agree_to_terms: boolean
  profile_visible: boolean
  share_updates?: boolean
}

export interface AthleteDetailsData {
  team_club?: string
  travel_amount?: number
  equipment_amount?: number
  training_nutrition_amount?: number
  competition_fees_amount?: number
  venue_facility_amount?: number
}

export interface TeamDetailsData {
  number_of_athletes?: number
  coach_manager_name?: string
  venue_facility_amount?: number
  team_equipment_amount?: number
  competition_fees_amount?: number
  group_travel_amount?: number
  kits_uniforms_amount?: number
  coaching_staff_costs_amount?: number
}

export interface CommunityDetailsData {
  target_group?: string
  number_of_participants?: number
  organiser_name?: string
  venue_space_rental_amount?: number
  equipment_pool_amount?: number
  coaching_sessions_amount?: number
  events_outreach_amount?: number
  programme_delivery_amount?: number
}

/**
 * Create a new profile with role-specific details
 */
export async function createProfile(
  profileData: CreateProfileData,
  roleDetails: AthleteDetailsData | TeamDetailsData | CommunityDetailsData,
) {
  // Insert profile
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .insert(profileData)
    .select()
    .single()

  if (profileError) {
    console.error("Error creating profile:", profileError)
    throw new Error(`Failed to create profile: ${profileError.message}`)
  }

  // Insert role-specific details
  const detailsTable = `${profileData.role_type}_details`
  const { error: detailsError } = await supabase.from(detailsTable).insert({
    profile_id: profile.id,
    ...roleDetails,
  })

  if (detailsError) {
    console.error(`Error creating ${detailsTable}:`, detailsError)
    // Rollback: delete the profile
    await supabase.from("profiles").delete().eq("id", profile.id)
    throw new Error(`Failed to create profile details: ${detailsError.message}`)
  }

  return profile
}

/**
 * Get all profiles with their role-specific details
 */
export async function getAllProfiles() {
  const { data: profiles, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("status", "active")
    .eq("profile_visible", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching profiles:", error)
    throw new Error(`Failed to fetch profiles: ${error.message}`)
  }

  // Fetch details for each profile type
  const profilesWithDetails = await Promise.all(
    profiles.map(async (profile) => {
      const detailsTable = `${profile.role_type}_details`
      const { data: details, error: detailsError } = await supabase
        .from(detailsTable)
        .select("*")
        .eq("profile_id", profile.id)
        .single()

      if (detailsError) {
        console.error(`Error fetching ${detailsTable}:`, detailsError)
        return profile
      }

      return {
        ...profile,
        ...details,
        id: profile.id, // Ensure profile ID is preserved
      }
    }),
  )

  return profilesWithDetails
}

/**
 * Get a single profile by slug
 */
export async function getProfileBySlug(slug: string) {
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "active")
    .single()

  if (error) {
    if (error.code === "PGRST116") {
      return null // Not found
    }
    console.error("Error fetching profile:", error)
    throw new Error(`Failed to fetch profile: ${error.message}`)
  }

  // Fetch role-specific details
  const detailsTable = `${profile.role_type}_details`
  const { data: details, error: detailsError } = await supabase
    .from(detailsTable)
    .select("*")
    .eq("profile_id", profile.id)
    .single()

  if (detailsError) {
    console.error(`Error fetching ${detailsTable}:`, detailsError)
    return profile
  }

  return {
    ...profile,
    ...details,
    id: profile.id, // Ensure profile ID is preserved
  }
}

/**
 * Get a single profile by ID
 */
export async function getProfileById(id: string) {
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single()

  if (error) {
    if (error.code === "PGRST116") {
      return null // Not found
    }
    console.error("Error fetching profile:", error)
    throw new Error(`Failed to fetch profile: ${error.message}`)
  }

  // Fetch role-specific details
  const detailsTable = `${profile.role_type}_details`
  const { data: details, error: detailsError } = await supabase
    .from(detailsTable)
    .select("*")
    .eq("profile_id", profile.id)
    .single()

  if (detailsError) {
    console.error(`Error fetching ${detailsTable}:`, detailsError)
    return profile
  }

  return {
    ...profile,
    ...details,
    id: profile.id, // Ensure profile ID is preserved
  }
}

export async function getProfileByUserId(userId: string) {
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle()

  if (error) throw new Error(`Failed to fetch owned profile: ${error.message}`)
  if (!profile) return null

  const detailsTable = `${profile.role_type}_details`
  const { data: details } = await supabase
    .from(detailsTable)
    .select("*")
    .eq("profile_id", profile.id)
    .maybeSingle()

  return { ...profile, ...(details || {}), id: profile.id }
}

// ============================================================================
// SUPPORT INTERACTION OPERATIONS
// ============================================================================

export interface CreateSupportInteractionData {
  profile_id: string
  sponsor_user_id: string
  sponsor_email: string
  amount: number
  category: string
  message?: string
  sponsor_id?: string
}

/**
 * Create a new support interaction
 */
export async function createSupportInteraction(
  data: CreateSupportInteractionData,
) {
  const { data: interaction, error } = await supabase
    .from("support_interactions")
    .insert(data)
    .select()
    .single()

  if (error) {
    console.error("Error creating support interaction:", error)
    throw new Error(`Failed to create support interaction: ${error.message}`)
  }

  return interaction
}

/**
 * Get all support interactions for a profile
 */
export async function getSupportInteractionsByProfile(profileId: string) {
  const { data: interactions, error } = await supabase
    .from("support_interactions")
    .select("*")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching support interactions:", error)
    throw new Error(`Failed to fetch support interactions: ${error.message}`)
  }

  return interactions
}

export async function getAllSupportInteractions() {
  const { data, error } = await supabase
    .from("support_interactions")
    .select(
      "id, profile_id, sponsor_id, amount, category, interaction_type, status, created_at, updated_at",
    )
    .order("created_at", { ascending: false })

  if (error)
    throw new Error(`Failed to fetch support interactions: ${error.message}`)
  return data || []
}

// ============================================================================
// SPONSOR OPERATIONS
// ============================================================================

export interface CreateSponsorData {
  user_id: string
  name: string
  email: string
  organization_name?: string
  sponsor_type?: "individual" | "business" | "organization"
  phone?: string
  website?: string
  preferred_impact_areas?: string[]
  budget_range?: string
  profile_visible?: boolean
  support_type?: string
  resource_types?: string[]
}

/**
 * Create a new sponsor
 */
export async function createSponsor(data: CreateSponsorData) {
  const { data: sponsor, error } = await supabase
    .from("sponsors")
    .insert(data)
    .select()
    .single()

  if (error) {
    console.error("Error creating sponsor:", error)
    throw new Error(`Failed to create sponsor: ${error.message}`)
  }

  return sponsor
}

export async function getSponsorByUserId(userId: string) {
  const { data, error } = await supabase
    .from("sponsors")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle()

  if (error) {
    throw new Error(`Failed to find sponsor: ${error.message}`)
  }

  return data
}

export async function getPublicSponsors() {
  const { data, error } = await supabase
    .from("sponsors")
    .select(
      "id, name, organization_name, sponsor_type, website, preferred_impact_areas, support_type, resource_types, created_at",
    )
    .eq("profile_visible", true)
    .eq("status", "active")
    .order("created_at", { ascending: false })

  if (error)
    throw new Error(`Failed to fetch public sponsors: ${error.message}`)
  return data || []
}

export async function getCommunityMetrics() {
  const [profilesResult, legacyAthletesResult, sponsorsResult, pilotResult] =
    await Promise.all([
      supabase.from("profiles").select("id").eq("role_type", "athlete"),
      supabase.from("athletes").select("id"),
      supabase.from("sponsors").select("id", { count: "exact", head: true }),
      supabase
        .from("pilot_signups")
        .select("id", { count: "exact", head: true }),
    ])

  if (profilesResult.error)
    throw new Error(`Failed to count profiles: ${profilesResult.error.message}`)
  if (legacyAthletesResult.error)
    throw new Error(
      `Failed to count legacy athletes: ${legacyAthletesResult.error.message}`,
    )
  if (sponsorsResult.error)
    throw new Error(`Failed to count sponsors: ${sponsorsResult.error.message}`)
  if (pilotResult.error)
    throw new Error(
      `Failed to count pilot signups: ${pilotResult.error.message}`,
    )

  const athletes = new Set(
    [...(profilesResult.data || []), ...(legacyAthletesResult.data || [])].map(
      (record) => record.id,
    ),
  ).size
  const sponsors = sponsorsResult.count || 0
  const pilotSignups = pilotResult.count || 0

  return {
    athletes,
    sponsors,
    foundingContributors: athletes + sponsors + pilotSignups,
  }
}

export async function canUserViewSupportInteractions(
  profileId: string,
  userId: string,
) {
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("user_id")
    .eq("id", profileId)
    .maybeSingle()

  if (profileError) {
    throw new Error(
      `Failed to check profile ownership: ${profileError.message}`,
    )
  }

  if (profile?.user_id === userId) return true

  const { data: interaction, error: interactionError } = await supabase
    .from("support_interactions")
    .select("id")
    .eq("profile_id", profileId)
    .eq("sponsor_user_id", userId)
    .limit(1)
    .maybeSingle()

  if (interactionError) {
    throw new Error(
      `Failed to check sponsor access: ${interactionError.message}`,
    )
  }

  return !!interaction
}

// ============================================================================
// PILOT SIGNUP OPERATIONS
// ============================================================================

export interface CreatePilotSignupData {
  full_name: string
  email: string
  stakeholder: string
  role: string
  role_other?: string | null
  linkedin_website?: string | null
  location?: string | null
  sports?: string | null
  involvement?: string[]
  agree_to_updates: boolean
}

export async function createPilotSignup(data: CreatePilotSignupData) {
  const { data: signup, error } = await supabase
    .from("pilot_signups")
    .insert(data)
    .select()
    .single()

  if (error) {
    console.error("Error creating pilot signup:", error)
    throw new Error(`Failed to create pilot signup: ${error.message}`)
  }

  return signup
}

export async function getAllPilotSignups() {
  const { data: signups, error } = await supabase
    .from("pilot_signups")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching pilot signups:", error)
    throw new Error(`Failed to fetch pilot signups: ${error.message}`)
  }

  return signups
}

/**
 * Get all sponsors
 */
export async function getAllSponsors() {
  const { data: sponsors, error } = await supabase
    .from("sponsors")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching sponsors:", error)
    throw new Error(`Failed to fetch sponsors: ${error.message}`)
  }

  return sponsors
}
