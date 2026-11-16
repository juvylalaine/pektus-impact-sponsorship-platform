import { Hono } from "npm:hono"
import { cors } from "npm:hono/cors"
import { logger } from "npm:hono/logger"
import * as kv from "./kv_store.tsx"
import * as db from "./database.tsx"

const app = new Hono()

app.use("*", logger(console.log))

app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: false,
  }),
)

app.options("/make-server-289cefc2/support-interest", (c) => {
  return c.json({ ok: true })
})

app.get("/make-server-289cefc2/health", (c) => {
  return c.json({ status: "ok" })
})

async function getAuthenticatedUser(c: any) {
  const authorization = c.req.header("Authorization")
  if (!authorization?.startsWith("Bearer ")) return null

  const token = authorization.slice("Bearer ".length)
  const { data, error } = await db.supabase.auth.getUser(token)
  if (error || !data.user) return null
  return data.user
}

async function getAdminUser(c: any) {
  const user = await getAuthenticatedUser(c)
  return user?.app_metadata?.role === "admin" ? user : null
}

// Map human-readable role to DB role_type
const roleTypeMap: Record<string, "athlete" | "team" | "community"> = {
  "Individual Athlete": "athlete",
  "Team/Club": "team",
  Community: "community",
}

// Map DB role_type back to human-readable role
const roleNameMap: Record<string, string> = {
  athlete: "Individual Athlete",
  team: "Team/Club",
  community: "Community",
}

const sponsorTypeMap: Record<string, "individual" | "business" | "organization"> =
  {
    Individual: "individual",
    "Company / Brand": "business",
    Foundation: "organization",
    Other: "organization",
  }

// Normalize a DB profile for the frontend
function normalizeProfile(profile: any): any {
  return {
    ...profile,
    role:
      profile.role || roleNameMap[profile.role_type] || "Individual Athlete",
    submittedAt:
      profile.submittedAt || profile.submitted_at || profile.created_at,
  }
}

function publicProfile(profile: any): any {
  const {
    email: _email,
    user_id: _userId,
    information_accurate: _informationAccurate,
    agree_to_terms: _agreeToTerms,
    share_updates: _shareUpdates,
    ...safeProfile
  } = normalizeProfile(profile)
  return safeProfile
}

// Get all profiles (athletes, teams, communities)
app.get("/make-server-289cefc2/athletes", async (c) => {
  try {
    const profiles = await db.getAllProfiles()
    const normalized = profiles.map(publicProfile)
    return c.json({ success: true, athletes: normalized })
  } catch (error) {
    console.error("Error fetching profiles:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch profiles",
      },
      500,
    )
  }
})

app.get("/make-server-289cefc2/community", async (c) => {
  try {
    const [stats, publicSponsors] = await Promise.all([
      db.getCommunityMetrics(),
      db.getPublicSponsors(),
    ])

    return c.json({
      success: true,
      stats,
      sponsors: publicSponsors,
    })
  } catch (error) {
    console.error("Error fetching community summary:", error)
    return c.json(
      { success: false, error: "Failed to fetch community summary" },
      500,
    )
  }
})

app.get("/make-server-289cefc2/athletes/slug/:slug", async (c) => {
  try {
    const profile = await db.getProfileBySlug(c.req.param("slug"))
    if (!profile || !profile.profile_visible) {
      return c.json({ success: false, error: "Profile not found" }, 404)
    }
    return c.json({ success: true, athlete: publicProfile(profile) })
  } catch (error) {
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch profile",
      },
      500,
    )
  }
})

app.get("/make-server-289cefc2/me/profile", async (c) => {
  try {
    const user = await getAuthenticatedUser(c)
    if (!user)
      return c.json({ success: false, error: "Authentication required" }, 401)
    const profile = await db.getProfileByUserId(user.id)
    if (!profile)
      return c.json({ success: false, error: "Profile not found" }, 404)
    return c.json({ success: true, athlete: publicProfile(profile) })
  } catch (error) {
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch profile",
      },
      500,
    )
  }
})

// Get single profile by ID
app.get("/make-server-289cefc2/athletes/:id", async (c) => {
  try {
    const id = c.req.param("id")
    const profile = await db.getProfileById(id)
    if (!profile || !profile.profile_visible || profile.status !== "active") {
      return c.json({ success: false, error: "Profile not found" }, 404)
    }
    return c.json({ success: true, athlete: publicProfile(profile) })
  } catch (error) {
    console.error("Error fetching profile:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch profile",
      },
      500,
    )
  }
})

// Submit profile application (athlete, team, or community)
app.post("/make-server-289cefc2/athletes", async (c) => {
  try {
    const user = await getAuthenticatedUser(c)
    if (!user?.email) {
      return c.json({ success: false, error: "Authentication required" }, 401)
    }

    const data = await c.req.json()

    const role_type = roleTypeMap[data.role] || "athlete"

    // Build base profile data
    const profileData: db.CreateProfileData = {
      user_id: user.id,
      slug: data.slug,
      role_type,
      name: data.name,
      email: user.email,
      sport: data.sport || null,
      level: data.level || null,
      location: data.location || null,
      story: data.story || null,
      currency_code: data.currency_code || "GBP",
      impact_areas: data.impact_areas || [],
      community_impact: data.community_impact || null,
      community_impact_details: data.community_impact_details || null,
      information_accurate: !!data.information_accurate,
      agree_to_terms: !!data.agree_to_terms,
      profile_visible: !!data.profile_visible,
      share_updates: !!data.share_updates,
    }

    // Build role-specific details
    let roleDetails: db.AthleteDetailsData | db.TeamDetailsData | db.CommunityDetailsData =
      {}

    if (role_type === "athlete") {
      roleDetails = ({
        team_club: data.team_club || null,
        travel_amount: data.travel_amount || null,
        equipment_amount: data.equipment_amount || null,
        training_nutrition_amount: data.training_nutrition_amount || null,
        competition_fees_amount: data.competition_fees_amount || null,
        venue_facility_amount: data.venue_facility_amount || null,
      } as db.AthleteDetailsData)
    } else if (role_type === "team") {
      roleDetails = ({
        number_of_athletes: data.number_of_athletes || null,
        coach_manager_name: data.coach_manager_name || null,
        venue_facility_amount: data.venue_facility_amount || null,
        team_equipment_amount: data.team_equipment_amount || null,
        competition_fees_amount: data.competition_fees_amount || null,
        group_travel_amount: data.group_travel_amount || null,
        kits_uniforms_amount: data.kits_uniforms_amount || null,
        coaching_staff_costs_amount: data.coaching_staff_costs_amount || null,
      } as db.TeamDetailsData)
    } else if (role_type === "community") {
      roleDetails = ({
        target_group: data.target_group || null,
        number_of_participants: data.number_of_participants || null,
        organiser_name: data.organiser_name || null,
        venue_space_rental_amount: data.venue_space_rental_amount || null,
        equipment_pool_amount: data.equipment_pool_amount || null,
        coaching_sessions_amount: data.coaching_sessions_amount || null,
        events_outreach_amount: data.events_outreach_amount || null,
        programme_delivery_amount: data.programme_delivery_amount || null,
      } as db.CommunityDetailsData)
    }

    const profile = await db.createProfile(profileData, roleDetails)
    return c.json({
      success: true,
      athlete: publicProfile({ ...profile, ...roleDetails, role: data.role }),
    })
  } catch (error) {
    console.error("Error creating profile:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to create profile",
      },
      500,
    )
  }
})

// Submit support interest
app.post("/make-server-289cefc2/support-interest", async (c) => {
  try {
    const user = await getAuthenticatedUser(c)
    if (!user?.email) {
      return c.json({ success: false, error: "Authentication required" }, 401)
    }

    const supportData = await c.req.json()

    if (
      !supportData.athlete_id ||
      !supportData.amount ||
      !supportData.category
    ) {
      return c.json({ success: false, error: "Missing required fields" }, 400)
    }

    const sponsor = await db.getSponsorByUserId(user.id)
    const interaction = await db.createSupportInteraction({
      profile_id: supportData.athlete_id,
      sponsor_id: sponsor?.id,
      sponsor_user_id: user.id,
      sponsor_email: user.email,
      amount: supportData.amount,
      category: supportData.category,
      message: supportData.message || null,
    })

    return c.json({ success: true, data: interaction })
  } catch (error) {
    console.error("Error saving support interest:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to save support interest",
      },
      500,
    )
  }
})

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// Get support interests for a profile
app.get("/make-server-289cefc2/support-interests/:athleteId", async (c) => {
  try {
    const user = await getAuthenticatedUser(c)
    if (!user)
      return c.json({ success: false, error: "Authentication required" }, 401)

    const athleteId = c.req.param("athleteId")
    if (!UUID_RE.test(athleteId))
      return c.json({ success: true, interests: [] })
    if (!(await db.canUserViewSupportInteractions(athleteId, user.id))) {
      return c.json(
        { success: false, error: "You do not have access to this activity" },
        403,
      )
    }
    const interests = await db.getSupportInteractionsByProfile(athleteId)
    return c.json({
      success: true,
      interests: interests.map(
        ({ sponsor_email: _email, sponsor_user_id: _userId, ...interest }) =>
          interest,
      ),
    })
  } catch (error) {
    console.error("Error fetching support interests:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch support interests",
      },
      500,
    )
  }
})

// Get timeline events for a profile
app.get("/make-server-289cefc2/timeline/:athleteId", async (c) => {
  try {
    const user = await getAuthenticatedUser(c)
    if (!user)
      return c.json({ success: false, error: "Authentication required" }, 401)

    const athleteId = c.req.param("athleteId")
    if (!UUID_RE.test(athleteId))
      return c.json({ success: true, supportInterests: [] })
    if (!(await db.canUserViewSupportInteractions(athleteId, user.id))) {
      return c.json(
        { success: false, error: "You do not have access to this activity" },
        403,
      )
    }

    const supportInterests = await db.getSupportInteractionsByProfile(athleteId)
    return c.json({
      success: true,
      supportInterests: (supportInterests || []).map(
        ({ sponsor_email: _email, sponsor_user_id: _userId, ...interest }) =>
          interest,
      ),
    })
  } catch (error) {
    console.error("Error fetching timeline:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch timeline",
      },
      500,
    )
  }
})

// Submit sponsor application
app.post("/make-server-289cefc2/sponsors", async (c) => {
  try {
    const user = await getAuthenticatedUser(c)
    if (!user?.email) {
      return c.json({ success: false, error: "Authentication required" }, 401)
    }

    const sponsorData = await c.req.json()

    const sponsor = await db.createSponsor({
      user_id: user.id,
      name: sponsorData.name || sponsorData.full_name,
      email: user.email,
      organization_name:
        sponsorData.organization_name ||
        sponsorData.organization ||
        sponsorData.organisation ||
        null,
      sponsor_type:
        sponsorTypeMap[sponsorData.sponsor_type] ||
        sponsorData.sponsor_type ||
        null,
      phone: sponsorData.phone || null,
      website: sponsorData.website || null,
      preferred_impact_areas:
        sponsorData.preferred_impact_areas || sponsorData.impact_areas || [],
      budget_range: sponsorData.budget_range || null,
      profile_visible: !!sponsorData.profile_visible,
      support_type: sponsorData.support_type || null,
      resource_types: sponsorData.resource_types || [],
    })

    return c.json({ success: true, sponsor })
  } catch (error) {
    console.error("Error creating sponsor:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to create sponsor",
      },
      500,
    )
  }
})

// Get all sponsors
app.get("/make-server-289cefc2/sponsors", async (c) => {
  try {
    if (!(await getAdminUser(c))) {
      return c.json(
        { success: false, error: "Administrator access required" },
        403,
      )
    }
    const sponsors = await db.getAllSponsors()
    return c.json({ success: true, sponsors })
  } catch (error) {
    console.error("Error fetching sponsors:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch sponsors",
      },
      500,
    )
  }
})

app.get("/make-server-289cefc2/admin/support-interactions", async (c) => {
  try {
    if (!(await getAdminUser(c))) {
      return c.json(
        { success: false, error: "Administrator access required" },
        403,
      )
    }
    const interactions = await db.getAllSupportInteractions()
    return c.json({ success: true, interactions })
  } catch (error) {
    return c.json(
      { success: false, error: "Failed to fetch support interactions" },
      500,
    )
  }
})

// Submit pilot signup
app.post("/make-server-289cefc2/pilot-signups", async (c) => {
  try {
    const data = await c.req.json()

    if (!data.full_name || !data.email || !data.stakeholder || !data.role) {
      return c.json(
        {
          success: false,
          error: "Missing required fields: full_name, email, stakeholder, role",
        },
        400,
      )
    }

    const signup = await db.createPilotSignup({
      full_name: data.full_name,
      email: data.email,
      stakeholder: data.stakeholder,
      role: data.role,
      role_other: data.role_other || null,
      linkedin_website: data.linkedin_website || null,
      location: data.location || null,
      sports: data.sports || null,
      involvement: data.involvement || [],
      agree_to_updates: !!data.agree_to_updates,
    })

    return c.json({ success: true, signup })
  } catch (error) {
    console.error("Error creating pilot signup:", error)
    return c.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to create pilot signup",
      },
      500,
    )
  }
})

// Get all pilot signups
app.get("/make-server-289cefc2/pilot-signups", async (c) => {
  try {
    if (!(await getAdminUser(c))) {
      return c.json(
        { success: false, error: "Administrator access required" },
        403,
      )
    }
    const signups = await db.getAllPilotSignups()
    return c.json({ success: true, signups })
  } catch (error) {
    console.error("Error fetching pilot signups:", error)
    return c.json(
      { success: false, error: "Failed to fetch pilot signups" },
      500,
    )
  }
})

// Submit resource request (KV store — no DB table for this yet)
app.post("/make-server-289cefc2/resource-requests", async (c) => {
  try {
    const requestData = await c.req.json()

    const id = `resource_request:${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const resourceRequest = {
      ...requestData,
      id,
      submittedAt: new Date().toISOString(),
      status: "pending",
    }

    await kv.set(id, resourceRequest)
    return c.json({ success: true, resourceRequest })
  } catch (error) {
    console.error("Error submitting resource request:", error)
    return c.json(
      {
        success: false,
        error:
          "Failed to submit resource request: " +
          (error instanceof Error ? error.message : String(error)),
      },
      500,
    )
  }
})

// Get all resource requests
app.get("/make-server-289cefc2/resource-requests", async (c) => {
  try {
    if (!(await getAdminUser(c))) {
      return c.json(
        { success: false, error: "Administrator access required" },
        403,
      )
    }
    const requests = await kv.getByPrefix("resource_request:")
    return c.json({ success: true, requests })
  } catch (error) {
    console.error("Error fetching resource requests:", error)
    return c.json(
      { success: false, error: "Failed to fetch resource requests" },
      500,
    )
  }
})

// Subscribe to email updates (KV store until email_subscriptions table is created)
app.post("/make-server-289cefc2/email-subscriptions", async (c) => {
  try {
    const { email } = await c.req.json()
    if (!email || !email.includes("@")) {
      return c.json({ success: false, error: "Valid email is required" }, 400)
    }
    const normalised = email.trim().toLowerCase()
    const id = crypto.randomUUID()
    await kv.set(`email_sub_${normalised}`, {
      id,
      email: normalised,
      source: "footer",
      created_at: new Date().toISOString(),
    })
    return c.json({ success: true, id, email: normalised })
  } catch (error) {
    console.error("Error creating email subscription:", error)
    return c.json({ success: false, error: "Failed to subscribe" }, 500)
  }
})

// Get all email subscriptions
app.get("/make-server-289cefc2/email-subscriptions", async (c) => {
  try {
    if (!(await getAdminUser(c))) {
      return c.json(
        { success: false, error: "Administrator access required" },
        403,
      )
    }
    const subscriptions = await kv.getByPrefix("email_sub_")
    return c.json({ success: true, subscriptions })
  } catch (error) {
    return c.json(
      { success: false, error: "Failed to fetch subscriptions" },
      500,
    )
  }
})

Deno.serve(app.fetch)
