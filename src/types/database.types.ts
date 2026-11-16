/**
 * Database Types for Pektus Impact Sponsorship Platform
 * Auto-generated types matching the Supabase schema
 */

// ============================================================================
// ENUMS
// ============================================================================

export type RoleType = "athlete" | "team" | "community"
export type ProfileLevel = "Grassroots" | "Amateur" | "Semi-pro" | "Professional"
export type CommunityImpact = "Yes" | "Not yet" | "No"
export type ProfileStatus = "active" | "pending" | "suspended" | "archived"
export type SponsorType = "individual" | "business" | "organization"
export type InteractionType = "interest" | "committed" | "completed"
export type InteractionStatus = "pending" | "approved" | "rejected" | "completed"

// ============================================================================
// CORE PROFILE TYPES
// ============================================================================

export interface Profile {
  id: string
  slug: string
  role_type: RoleType

  // Basic Information
  name: string
  email: string
  sport: string | null
  level: ProfileLevel | null
  location: string | null

  // Story and Impact
  story: string | null
  currency_code: string
  impact_areas: string[]
  community_impact: CommunityImpact | null
  community_impact_details: string | null

  // Consent and Status
  information_accurate: boolean
  agree_to_terms: boolean
  profile_visible: boolean
  share_updates: boolean
  status: ProfileStatus

  // Timestamps
  submitted_at: string
  created_at: string
  updated_at: string
}

export interface AthleteDetails {
  profile_id: string

  // Athlete-specific info
  team_club: string | null

  // Support goals
  travel_amount: number | null
  equipment_amount: number | null
  training_nutrition_amount: number | null
  competition_fees_amount: number | null
  venue_facility_amount: number | null

  // Tracking raised amounts
  travel_raised: number
  equipment_raised: number
  training_nutrition_raised: number
  competition_fees_raised: number
  venue_facility_raised: number

  created_at: string
  updated_at: string
}

export interface TeamDetails {
  profile_id: string

  // Team-specific info
  number_of_athletes: number | null
  coach_manager_name: string | null

  // Support goals
  venue_facility_amount: number | null
  team_equipment_amount: number | null
  competition_fees_amount: number | null
  group_travel_amount: number | null
  kits_uniforms_amount: number | null
  coaching_staff_costs_amount: number | null

  // Tracking raised amounts
  venue_facility_raised: number
  team_equipment_raised: number
  competition_fees_raised: number
  group_travel_raised: number
  kits_uniforms_raised: number
  coaching_staff_costs_raised: number

  created_at: string
  updated_at: string
}

export interface CommunityDetails {
  profile_id: string

  // Community-specific info
  target_group: string | null
  number_of_participants: number | null
  organiser_name: string | null

  // Support goals
  venue_space_rental_amount: number | null
  equipment_pool_amount: number | null
  coaching_sessions_amount: number | null
  events_outreach_amount: number | null
  programme_delivery_amount: number | null

  // Tracking raised amounts
  venue_space_rental_raised: number
  equipment_pool_raised: number
  coaching_sessions_raised: number
  events_outreach_raised: number
  programme_delivery_raised: number

  created_at: string
  updated_at: string
}

// ============================================================================
// COMPLETE PROFILE TYPES (WITH DETAILS)
// ============================================================================

export interface AthleteProfileComplete extends Profile {
  role_type: "athlete"
  athlete_details: AthleteDetails
}

export interface TeamProfileComplete extends Profile {
  role_type: "team"
  team_details: TeamDetails
}

export interface CommunityProfileComplete extends Profile {
  role_type: "community"
  community_details: CommunityDetails
}

export type ProfileComplete = AthleteProfileComplete | TeamProfileComplete | CommunityProfileComplete

// ============================================================================
// SPONSOR TYPES
// ============================================================================

export interface Sponsor {
  id: string

  // Sponsor information
  name: string
  email: string
  organization_name: string | null
  sponsor_type: SponsorType | null

  // Contact and preferences
  phone: string | null
  website: string | null
  preferred_impact_areas: string[]
  budget_range: string | null

  // Status
  status: ProfileStatus

  // Timestamps
  created_at: string
  updated_at: string
}

// ============================================================================
// SUPPORT INTERACTION TYPES
// ============================================================================

export interface SupportInteraction {
  id: string

  // Relationships
  profile_id: string
  sponsor_id: string | null
  sponsor_email: string

  // Support details
  amount: number
  category: string
  message: string | null
  interaction_type: InteractionType

  // Status tracking
  status: InteractionStatus

  // Timestamps
  created_at: string
  updated_at: string
}

// ============================================================================
// API REQUEST/RESPONSE TYPES
// ============================================================================

export interface CreateProfileRequest {
  // Profile data
  slug: string
  role_type: RoleType
  name: string
  email: string
  sport?: string
  level?: ProfileLevel
  location?: string
  story?: string
  currency_code?: string
  impact_areas?: string[]
  community_impact?: CommunityImpact
  community_impact_details?: string

  // Consent
  information_accurate: boolean
  agree_to_terms: boolean
  profile_visible: boolean
  share_updates?: boolean

  // Role-specific details
  athlete_details?: Partial<Omit<AthleteDetails, "profile_id" | "created_at" | "updated_at" | "travel_raised" | "equipment_raised" | "training_nutrition_raised" | "competition_fees_raised" | "venue_facility_raised">>
  team_details?: Partial<Omit<TeamDetails, "profile_id" | "created_at" | "updated_at" | "venue_facility_raised" | "team_equipment_raised" | "competition_fees_raised" | "group_travel_raised" | "kits_uniforms_raised" | "coaching_staff_costs_raised">>
  community_details?: Partial<Omit<CommunityDetails, "profile_id" | "created_at" | "updated_at" | "venue_space_rental_raised" | "equipment_pool_raised" | "coaching_sessions_raised" | "events_outreach_raised" | "programme_delivery_raised">>
}

export interface CreateSupportInteractionRequest {
  profile_id: string
  sponsor_email: string
  amount: number
  category: string
  message?: string
  sponsor_id?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// ============================================================================
// FRONTEND FORM TYPES
// ============================================================================

export interface ProfileFormData {
  // Role selection
  role: "Individual Athlete" | "Team/Club" | "Community"

  // Basic info
  name: string
  programmeName: string
  sport: string
  level: string
  city: string
  country: string
  email: string

  // Role-specific fields
  teamClub: string
  numberOfAthletes: string
  coachManagerName: string
  targetGroup: string
  numberOfParticipants: string
  organiserName: string

  // Support amounts
  travelAmount: string
  equipmentAmount: string
  trainingNutritionAmount: string
  competitionFeesAmount: string
  venueFacilityAmount: string
  teamEquipmentAmount: string
  groupTravelAmount: string
  kitsUniformsAmount: string
  coachingStaffCostsAmount: string
  venueSpaceRentalAmount: string
  equipmentPoolAmount: string
  coachingSessionsAmount: string
  eventsOutreachAmount: string
  programmeDeliveryAmount: string
  otherSupport: string
  otherSupportAmount: string

  // Story and impact
  story: string
  mission: string
  communityImpact: string
  communityImpactDetails: string
  futureImpact: string

  // File upload
  qrCode: File | null
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Map frontend role names to database role_type
 */
export const ROLE_TYPE_MAP: Record<string, RoleType> = {
  "Individual Athlete": "athlete",
  "Team/Club": "team",
  Community: "community",
} as const

/**
 * Reverse map for display purposes
 */
export const ROLE_DISPLAY_MAP: Record<RoleType, string> = {
  athlete: "Individual Athlete",
  team: "Team/Club",
  community: "Community",
} as const
