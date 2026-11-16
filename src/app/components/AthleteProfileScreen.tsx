import { useState } from "react"
import { useNavigate } from "react-router"
import { projectId, publicAnonKey } from "/utils/supabase/info"
import { useAuth } from "../context/AuthContext"
import {
  ArrowRight,
  Shield,
  Search,
  Users,
  Heart,
  Zap,
  CheckCircle,
} from "lucide-react"
import {
  COUNTRIES,
  CURRENCIES,
  getCurrencyForCountry,
  getConversionHelper,
  convertToGBP,
  Country,
} from "../utils/currency"
import { IMPACT_AREAS, impactAreaClasses } from "../utils/impactAreas"

const HERO_IMG =
  "https://images.unsplash.com/photo-1526676037777-05a232554f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400"

const FIELD_CLS =
  "w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/30 focus:border-[#7c3aed] text-sm transition-all"
const LABEL_CLS = "font-medium text-[13px] text-gray-700 w-32 shrink-0"

interface AthleteProfileScreenProps {
  onBack: () => void
  onViewDashboard: () => void
  onCreateProfile: () => void
  mode?: "live" | "demo"
}

const COMMUNITY_IMPACT_OPTIONS = ["Yes", "Not yet", "No"]

const FUTURE_IMPACT_OPTIONS = [
  "Youth coaching",
  "Mentorship",
  "Community events",
  "Women in sport initiatives",
  "Inclusive sports programs",
  "Other",
]

export function AthleteProfileScreen({
  onBack,
  onViewDashboard,
  onCreateProfile,
  mode = "live",
}: AthleteProfileScreenProps) {
  const navigate = useNavigate()
  const { user, session, openAuthModal } = useAuth()
  const [selectedImpactAreas, setSelectedImpactAreas] = useState<string[]>([])
  const [futureImpactOptions, setFutureImpactOptions] = useState<string[]>([])
  const [consentChecks, setConsentChecks] = useState({
    informationAccurate: false,
    agreeToTerms: false,
    profileVisible: false,
    shareUpdates: false,
  })
  const [formData, setFormData] = useState({
    name: "",
    sport: "",
    level: "",
    city: "",
    country: "",
    teamClub: "",
    email: "",
    // Individual Athlete support goals
    travelAmount: "",
    equipmentAmount: "",
    trainingNutritionAmount: "",
    competitionFeesAmount: "",
    venueFacilityAmount: "",
    // Team/Club specific fields
    numberOfAthletes: "",
    coachManagerName: "",
    teamEquipmentAmount: "",
    groupTravelAmount: "",
    kitsUniformsAmount: "",
    coachingStaffCostsAmount: "",
    // Community specific fields
    programmeName: "",
    targetGroup: "",
    numberOfParticipants: "",
    organiserName: "",
    venueSpaceRentalAmount: "",
    equipmentPoolAmount: "",
    coachingSessionsAmount: "",
    eventsOutreachAmount: "",
    programmeDeliveryAmount: "",
    // Common fields
    otherSupport: "",
    otherSupportAmount: "",
    story: "",
    mission: "",
    communityImpact: "",
    communityImpactDetails: "",
    futureImpact: "",
    role: "Individual Athlete",
    qrCode: null as File | null,
  })

  // Get selected country and its currency
  const selectedCountry = COUNTRIES.find((c) => c.name === formData.country)
  const athleteCurrency = selectedCountry ? selectedCountry.currencyCode : "GBP"
  const currencySymbol = CURRENCIES[athleteCurrency]?.symbol || "£"

  const toggleImpactArea = (impactArea: string) => {
    setSelectedImpactAreas((prev) => {
      if (prev.includes(impactArea)) {
        return prev.filter((ia) => ia !== impactArea)
      }
      if (prev.length < 3) {
        return [...prev, impactArea]
      }
      return prev
    })
  }

  const toggleFutureImpact = (option: string) => {
    setFutureImpactOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option],
    )
  }

  const showInitiativeDetails = formData.communityImpact === "Yes"

  const showFutureImpact = formData.communityImpact === "Not yet"

  // Generate slug helper function
  function generateSlug(name: string): string {
    return name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
  }

  const handleSubmit = async () => {
    if (
      !consentChecks.informationAccurate ||
      !consentChecks.agreeToTerms ||
      !consentChecks.profileVisible
    ) {
      alert("Please check all required consent boxes to continue.")
      return
    }

    if (mode === "demo") {
      navigate("/demo/athlete/dashboard")
      return
    }

    try {
      // Generate unique slug from appropriate name field
      const slugName =
        formData.role === "Community" ? formData.programmeName : formData.name
      const baseSlug = generateSlug(slugName)

      // Fetch existing athletes to check for slug conflicts
      const checkResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/athletes`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        },
      )

      let finalSlug = baseSlug
      if (checkResponse.ok) {
        const result = await checkResponse.json()
        if (result.success && result.athletes) {
          // Get all existing slugs
          const existingSlugs = result.athletes.map((a: any) => a.slug)

          // Check for conflicts and add incrementing number if needed
          if (existingSlugs.includes(baseSlug)) {
            let counter = 1
            while (existingSlugs.includes(`${baseSlug}-${counter}`)) {
              counter++
            }
            finalSlug = `${baseSlug}-${counter}`
          }
        }
      }

      // Combine city and country into location field
      const location =
        formData.city && formData.country
          ? `${formData.city}, ${formData.country}`
          : formData.city || formData.country || ""

      // Store amounts in local currency (no conversion)
      const parseAmount = (amount: string): number | null => {
        if (!amount) return null
        return Number(amount)
      }

      // Prepare data object based on role
      const baseData = {
        role: formData.role,
        name:
          formData.role === "Community"
            ? formData.programmeName
            : formData.name,
        slug: finalSlug,
        sport: formData.sport,
        level: formData.level,
        location: location,
        email: formData.email,
        story: formData.story,
        currency_code: athleteCurrency,
        community_impact: formData.communityImpact,
        community_impact_details: formData.communityImpactDetails,
        information_accurate: consentChecks.informationAccurate,
        agree_to_terms: consentChecks.agreeToTerms,
        profile_visible: consentChecks.profileVisible,
        share_updates: consentChecks.shareUpdates,
        impact_areas: selectedImpactAreas,
        future_impact_options: futureImpactOptions,
      }

      // Add role-specific fields
      let roleSpecificData = {}

      if (formData.role === "Individual Athlete") {
        roleSpecificData = {
          team_club: formData.teamClub,
          travel_amount: parseAmount(formData.travelAmount),
          equipment_amount: parseAmount(formData.equipmentAmount),
          training_nutrition_amount: parseAmount(
            formData.trainingNutritionAmount,
          ),
          competition_fees_amount: parseAmount(formData.competitionFeesAmount),
          venue_facility_amount: parseAmount(formData.venueFacilityAmount),
        }
      } else if (formData.role === "Team/Club") {
        roleSpecificData = {
          number_of_athletes: formData.numberOfAthletes
            ? Number(formData.numberOfAthletes)
            : null,
          coach_manager_name: formData.coachManagerName,
          venue_facility_amount: parseAmount(formData.venueFacilityAmount),
          team_equipment_amount: parseAmount(formData.teamEquipmentAmount),
          competition_fees_amount: parseAmount(formData.competitionFeesAmount),
          group_travel_amount: parseAmount(formData.groupTravelAmount),
          kits_uniforms_amount: parseAmount(formData.kitsUniformsAmount),
          coaching_staff_costs_amount: parseAmount(
            formData.coachingStaffCostsAmount,
          ),
        }
      } else if (formData.role === "Community") {
        roleSpecificData = {
          target_group: formData.targetGroup,
          number_of_participants: formData.numberOfParticipants
            ? Number(formData.numberOfParticipants)
            : null,
          organiser_name: formData.organiserName,
          venue_space_rental_amount: parseAmount(
            formData.venueSpaceRentalAmount,
          ),
          equipment_pool_amount: parseAmount(formData.equipmentPoolAmount),
          coaching_sessions_amount: parseAmount(
            formData.coachingSessionsAmount,
          ),
          events_outreach_amount: parseAmount(formData.eventsOutreachAmount),
          programme_delivery_amount: parseAmount(
            formData.programmeDeliveryAmount,
          ),
        }
      }

      const rolePrefix =
        formData.role === "Individual Athlete"
          ? "a"
          : formData.role === "Team/Club"
            ? "t"
            : "c"
      const fullPayload = { ...baseData, ...roleSpecificData }

      // Gate on auth — if not signed in, save form + open auth modal
      if (!user || !session) {
        localStorage.setItem(
          "pektus_pending_submission",
          JSON.stringify({
            type: "athlete",
            payload: fullPayload,
            rolePrefix,
            slug: finalSlug,
          }),
        )
        openAuthModal("athlete")
        return
      }

      // Submit to backend API
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/athletes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify(fullPayload),
        },
      )

      const result = await response.json()

      if (!result.success) {
        console.error("Backend error:", result.error)
        alert("Something went wrong. Please try again.")
        return
      }

      console.log("Profile saved:", result.athlete)
      navigate(`/${rolePrefix}/${finalSlug}`, { replace: true })
    } catch (err) {
      console.error("Error submitting athlete profile:", err)
      alert("An error occurred. Please try again.")
    }
  }

  const canSubmit =
    consentChecks.informationAccurate &&
    consentChecks.agreeToTerms &&
    consentChecks.profileVisible

  return (
    <div className="min-h-screen bg-[#0a0a14]">
      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden pt-14 md:pt-16">
        <img
          src={HERO_IMG}
          alt="Athlete holding rugby ball"
          fetchpriority="high"
          className="absolute right-0 top-0 h-full w-[55%] object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a14] via-[#0a0a14]/90 to-[#0a0a14]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a14]/95 via-[#0a0a14]/75 to-[#0a0a14]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24">
          <div className="max-w-[600px]">
            <p className="text-[#f5c518] text-[11px] font-bold uppercase tracking-[0.2em] mb-5">
              For Athletes, Teams &amp; Community Programmes
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-[72px] font-extrabold text-white leading-[1.03] tracking-tight mb-6">
              Your talent deserves
              <br />
              an <span className="italic text-[#f5c518]">opportunity.</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">
              Create your Pektus profile and connect with sponsors who care
              about impact, not just visibility.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { icon: CheckCircle, text: "Free to join" },
                { icon: Zap, text: "Takes about 2 minutes" },
                { icon: Shield, text: "No agents required" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-2 text-[13px] text-white/60"
                >
                  <Icon className="size-4 text-[#7c3aed]" />
                  {text}
                </span>
              ))}
            </div>

            <a
              href="#apply-form"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#7c3aed] text-white font-bold text-[15px] hover:bg-[#6d28d9] transition-all shadow-[0_8px_32px_rgba(124,58,237,0.4)]"
            >
              Create My Impact Profile
              <ArrowRight className="size-4" />
            </a>
            <p className="text-white/25 text-[12px] mt-3">
              No credit card. Ever.
            </p>
          </div>
        </div>

        {/* Trust card */}
        <div className="absolute bottom-8 right-8 hidden xl:block z-10">
          <div className="bg-[#0d0d1f]/90 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-3">
              Trusted by sponsors who care
            </p>
            <div className="grid grid-cols-4 gap-4">
              {[
                { icon: Shield, label: "Identity\nVerified" },
                { icon: CheckCircle, label: "Athlete\nVerified" },
                { icon: Heart, label: "Impact\nFocused" },
                { icon: Shield, label: "Data\nProtected" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center gap-1.5"
                >
                  <div className="size-9 rounded-full bg-[#7c3aed]/15 border border-[#7c3aed]/20 flex items-center justify-center">
                    <Icon className="size-4 text-[#a78bfa]" />
                  </div>
                  <p className="text-white/40 text-[9px] leading-tight whitespace-pre-line">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STEPS STRIP ── */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                n: "01",
                Icon: Search,
                title: "Be Discovered",
                body: "Connect with sponsors who care about impact, not follower count.",
              },
              {
                n: "02",
                Icon: Users,
                title: "No Intermediaries",
                body: "Direct connections mean more support goes to you and your goals.",
              },
              {
                n: "03",
                Icon: Heart,
                title: "Share Your Story",
                body: "Showcase your community work and the difference you're making.",
              },
              {
                n: "04",
                Icon: Zap,
                title: "Takes 2 Minutes",
                body: "Quick and simple. No complex applications or long forms required.",
              },
            ].map(({ n, Icon, title, body }) => (
              <div key={n} className="flex items-start gap-3">
                <div className="size-10 rounded-full bg-[#7c3aed] flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-[11px] tracking-wide">
                    {n}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-[#0a0a14] text-[14px] mb-1">
                    {title}
                  </h4>
                  <p className="text-gray-500 text-[12px] leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FORM SECTION ── */}
      <div id="apply-form" className="bg-[#f8f9fc] py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0a0a14] mb-2">
              Create Your Impact Profile
            </h2>
            <p className="text-gray-500">
              Tell us about yourself, your goals and the impact you're creating.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column - About, Story */}
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="mb-4">
                  <h2 className="text-base sm:text-lg font-semibold mb-3">
                    I'm creating a profile for:
                  </h2>
                  <div className="flex flex-col gap-2">
                    <label
                      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-all border-2 hover:border-indigo-300 bg-white/50"
                      style={{
                        borderColor:
                          formData.role === "Individual Athlete"
                            ? "#7c3aed"
                            : "#E5E7EB",
                        backgroundColor:
                          formData.role === "Individual Athlete"
                            ? "#f3eeff"
                            : "white",
                      }}
                    >
                      <input
                        type="radio"
                        name="role"
                        value="Individual Athlete"
                        checked={formData.role === "Individual Athlete"}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            role: e.target.value,
                          })
                        }
                        className="w-4 h-4 text-indigo-600 focus:ring-2 focus:ring-indigo-500 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-semibold block">
                          Athlete
                        </span>
                        <p className="text-xs text-gray-600">
                          Solo competitor or team player
                        </p>
                      </div>
                    </label>
                    <label
                      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-all border-2 hover:border-green-300 bg-white/50"
                      style={{
                        borderColor:
                          formData.role === "Team/Club" ? "#059669" : "#E5E7EB",
                        backgroundColor:
                          formData.role === "Team/Club" ? "#ecfdf5" : "white",
                      }}
                    >
                      <input
                        type="radio"
                        name="role"
                        value="Team/Club"
                        checked={formData.role === "Team/Club"}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            role: e.target.value,
                          })
                        }
                        className="w-4 h-4 text-green-600 focus:ring-2 focus:ring-green-500 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-semibold block">
                          Team / Club
                        </span>
                        <p className="text-xs text-gray-600">
                          Group or organization
                        </p>
                      </div>
                    </label>
                    <label
                      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg cursor-pointer transition-all border-2 hover:border-orange-300 bg-white/50"
                      style={{
                        borderColor:
                          formData.role === "Community" ? "#ea580c" : "#E5E7EB",
                        backgroundColor:
                          formData.role === "Community" ? "#fff7ed" : "white",
                      }}
                    >
                      <input
                        type="radio"
                        name="role"
                        value="Community"
                        checked={formData.role === "Community"}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            role: e.target.value,
                          })
                        }
                        className="w-4 h-4 text-orange-600 focus:ring-2 focus:ring-orange-500 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-semibold block">
                          Community
                        </span>
                        <p className="text-xs text-gray-600">
                          Programme or initiative
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-semibold mb-3">
                  Basic Info
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  {/* Dynamic Name Field */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                    <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                      {formData.role === "Individual Athlete" && "Full Name"}
                      {formData.role === "Team/Club" && "Team / Club Name"}
                      {formData.role === "Community" && "Programme Name"}
                    </label>
                    <input
                      type="text"
                      value={
                        formData.role === "Community"
                          ? formData.programmeName
                          : formData.name
                      }
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          ...(formData.role === "Community"
                            ? { programmeName: e.target.value }
                            : { name: e.target.value }),
                        })
                      }
                      placeholder={
                        formData.role === "Individual Athlete"
                          ? "e.g., Alex Rivera"
                          : formData.role === "Team/Club"
                            ? "e.g., Manchester United FC"
                            : "e.g., Youth Basketball Initiative"
                      }
                      className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                    />
                  </div>

                  {/* Sport Field - All Roles */}
                  <div className="space-y-1.5 sm:space-y-0 sm:flex sm:items-center sm:gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 sm:flex-1">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Sport
                      </label>
                      <input
                        type="text"
                        value={formData.sport}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            sport: e.target.value,
                          })
                        }
                        placeholder="e.g., Football, Basketball"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                    <select
                      value={formData.level}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          level: e.target.value,
                        })
                      }
                      className="w-full sm:w-48 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                    >
                      <option value="">
                        {formData.role === "Community"
                          ? "Programme level"
                          : "Competition level"}
                      </option>
                      <option value="Grassroots">Grassroots</option>
                      <option value="Amateur">Amateur</option>
                      <option value="Semi-pro">Semi-pro</option>
                      <option value="Professional">Professional</option>
                    </select>
                  </div>

                  {/* Team/Club: Number of Athletes */}
                  {formData.role === "Team/Club" && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Number of Athletes
                      </label>
                      <input
                        type="number"
                        value={formData.numberOfAthletes}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            numberOfAthletes: e.target.value,
                          })
                        }
                        placeholder="e.g., 25"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                  )}

                  {/* Community: Target Group */}
                  {formData.role === "Community" && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Target Group
                      </label>
                      <input
                        type="text"
                        value={formData.targetGroup}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            targetGroup: e.target.value,
                          })
                        }
                        placeholder="e.g., Youth, Women, Underserved"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                  )}

                  {/* Community: Number of Participants */}
                  {formData.role === "Community" && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Participants
                      </label>
                      <input
                        type="number"
                        value={formData.numberOfParticipants}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            numberOfParticipants: e.target.value,
                          })
                        }
                        placeholder="e.g., 50"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5 sm:space-y-0 sm:flex sm:items-center sm:gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 sm:flex-1">
                      <label className="font-medium text-xs sm:text-sm sm:w-28 flex-shrink-0">
                        Location
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            city: e.target.value,
                          })
                        }
                        placeholder="City"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                    <select
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          country: e.target.value,
                        })
                      }
                      className="w-full sm:w-44 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                    >
                      <option value="">Country</option>
                      {COUNTRIES.map((country) => (
                        <option key={country.code} value={country.name}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Individual Athlete: Club (Optional) */}
                  {formData.role === "Individual Athlete" && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Club{" "}
                        <span className="text-gray-400 text-[10px] sm:text-xs">
                          (optional)
                        </span>
                      </label>
                      <input
                        type="text"
                        value={formData.teamClub}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            teamClub: e.target.value,
                          })
                        }
                        placeholder="e.g., Manchester Athletics Club"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                  )}

                  {/* Team/Club: Coach / Manager Name */}
                  {formData.role === "Team/Club" && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Coach / Manager
                      </label>
                      <input
                        type="text"
                        value={formData.coachManagerName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            coachManagerName: e.target.value,
                          })
                        }
                        placeholder="e.g., Sarah Johnson"
                        className="flex-1 px-3 py-2 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                      />
                    </div>
                  )}

                  {/* Community: Organiser Name */}
                  {formData.role === "Community" && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                      <label className="font-medium text-xs sm:text-sm sm:w-32 flex-shrink-0">
                        Organiser Name
                      </label>
                      <input
                        type="text"
                        value={formData.organiserName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            organiserName: e.target.value,
                          })
                        }
                        placeholder="e.g., Marcus Chen"
                        className="flex-1 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                      />
                    </div>
                  )}

                  {/* Email - All Roles */}
                  <div className="flex items-center gap-4">
                    <label className="font-medium text-sm w-32">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      placeholder="your@email.com"
                      className="flex-1 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="text-lg font-semibold mb-3">Your Story</h2>
                <p className="text-xs text-gray-600 mb-3">
                  Tell sponsors about my sport/team & the impact I/we hope to
                  create.
                </p>

                <textarea
                  value={formData.story}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      story: e.target.value,
                    })
                  }
                  placeholder="Example: I'm a rugby player from Leeds balancing work and training. I'm working to compete nationally while helping younger girls discover the sport."
                  className="w-full h-20 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none text-sm"
                />
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h2 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">
                  Impact Areas
                </h2>
                <p className="text-[10px] sm:text-xs text-gray-600 mb-3">
                  Select up to 3 causes you support.
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {IMPACT_AREAS.map((area) => {
                    const isSelected = selectedImpactAreas.includes(area)
                    return (
                      <button
                        key={area}
                        onClick={() => toggleImpactArea(area)}
                        className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all ${
                          isSelected
                            ? impactAreaClasses(area, "solid")
                            : "bg-white border-gray-200 text-gray-600 hover:border-[#7c3aed]/40 hover:text-[#7c3aed]"
                        }`}
                      >
                        {area}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right Column - Where Support Helps, Community Impact, Consent */}
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h2 className="text-base sm:text-lg font-semibold mb-1.5 sm:mb-2">
                  Support Goals
                </h2>
                <p className="text-[10px] sm:text-xs text-gray-600 mb-2 sm:mb-2.5">
                  Add estimated amounts in your local currency
                  {formData.country && ` (${currencySymbol})`}.
                </p>

                <div className="space-y-2 sm:space-y-2.5">
                  {/* INDIVIDUAL ATHLETE Support Goals */}
                  {formData.role === "Individual Athlete" && (
                    <>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Travel
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.travelAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                travelAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" && formData.travelAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.travelAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Equipment
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.equipmentAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                equipmentAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.equipmentAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.equipmentAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Training & Nutrition
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.trainingNutritionAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                trainingNutritionAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.trainingNutritionAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.trainingNutritionAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Competition Fees
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.competitionFeesAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                competitionFeesAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.competitionFeesAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.competitionFeesAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Venue / Facility Rental
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.venueFacilityAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                venueFacilityAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.venueFacilityAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.venueFacilityAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                    </>
                  )}

                  {/* TEAM/CLUB Support Goals */}
                  {formData.role === "Team/Club" && (
                    <>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Venue / Facility Rental
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.venueFacilityAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                venueFacilityAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.venueFacilityAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.venueFacilityAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Team Equipment
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.teamEquipmentAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                teamEquipmentAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.teamEquipmentAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.teamEquipmentAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Competition Entry Fees
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.competitionFeesAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                competitionFeesAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.competitionFeesAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.competitionFeesAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Group Travel
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.groupTravelAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                groupTravelAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.groupTravelAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.groupTravelAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Kits / Uniforms
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.kitsUniformsAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                kitsUniformsAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.kitsUniformsAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.kitsUniformsAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Coaching / Staff Costs
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.coachingStaffCostsAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                coachingStaffCostsAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.coachingStaffCostsAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.coachingStaffCostsAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                    </>
                  )}

                  {/* COMMUNITY Support Goals */}
                  {formData.role === "Community" && (
                    <>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Venue / Space Rental
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.venueSpaceRentalAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                venueSpaceRentalAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.venueSpaceRentalAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.venueSpaceRentalAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Equipment Pool
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.equipmentPoolAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                equipmentPoolAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.equipmentPoolAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.equipmentPoolAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Coaching Sessions
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.coachingSessionsAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                coachingSessionsAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.coachingSessionsAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.coachingSessionsAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Events / Outreach
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.eventsOutreachAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                eventsOutreachAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.eventsOutreachAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.eventsOutreachAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                      <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_140px_auto] gap-x-2 sm:gap-x-3 gap-y-1 items-center">
                        <label className="font-medium text-xs sm:text-sm">
                          Programme Delivery
                        </label>
                        <div className="relative">
                          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs sm:text-sm">
                            {currencySymbol}
                          </span>
                          <input
                            type="number"
                            placeholder="Amount"
                            value={formData.programmeDeliveryAmount}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                programmeDeliveryAmount: e.target.value,
                              })
                            }
                            className="w-full sm:w-[140px] pl-6 sm:pl-7 pr-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 text-xs sm:text-sm"
                          />
                        </div>
                        {athleteCurrency !== "GBP" &&
                        formData.programmeDeliveryAmount ? (
                          <span className="text-[10px] sm:text-xs text-gray-500 col-start-2 sm:col-start-3">
                            {getConversionHelper(
                              Number(formData.programmeDeliveryAmount),
                              athleteCurrency,
                            )}
                          </span>
                        ) : (
                          <span className="hidden sm:block"></span>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {athleteCurrency !== "GBP" && (
                  <div className="mt-3 p-3 bg-[#7c3aed]/6 border border-[#7c3aed]/20 rounded-xl">
                    <p className="text-[11px] text-[#7c3aed]">
                      Amounts shown in your local currency. Sponsors can view
                      and support in their preferred currency.
                    </p>
                  </div>
                )}

                {/* Strengthen Your Request Card */}
                <div className="mt-4 p-4 bg-[#7c3aed]/6 border border-[#7c3aed]/20 rounded-xl">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-[16px]">✦</span>
                    <h3 className="text-[14px] font-bold text-[#0a0a14]">
                      Strengthen Your Request
                    </h3>
                  </div>
                  <p className="text-[12px] text-gray-600 mb-3 leading-relaxed">
                    Complete your Impact Support Tracker to show clear proof of
                    your needs. Sponsors are more likely to support transparent,
                    verified requests.
                  </p>
                  <a
                    href="https://docs.google.com/document/d/1hw07UXp2Tigdyh7BsYX7nuIqT9Yq1okB2lr46y9MWgc/edit?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#7c3aed] text-[13px] font-semibold hover:text-[#6d28d9] transition-colors"
                  >
                    Make a copy and fill in your tracker{" "}
                    <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="text-lg font-semibold mb-3">Community Impact</h2>
                <p className="text-xs text-gray-600 mb-3">
                  Do you support your community through sport?
                </p>

                <div className="flex gap-4">
                  {COMMUNITY_IMPACT_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="communityImpact"
                        value={option}
                        checked={formData.communityImpact === option}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            communityImpact: e.target.value,
                          })
                        }
                        className="w-4 h-4 text-[#7c3aed] accent-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/30"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>

                {showInitiativeDetails && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <label className="block text-sm font-medium mb-2">
                      Tell us about it (optional)
                    </label>
                    <textarea
                      value={formData.communityImpactDetails}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          communityImpactDetails: e.target.value,
                        })
                      }
                      placeholder="Example: I run a weekly rugby clinic for girls aged 12–16 in my community."
                      className="w-full h-20 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none text-sm"
                    />
                  </div>
                )}

                {showFutureImpact && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h3 className="font-semibold mb-3 text-sm">
                      What kind of impact would you like to create through
                      sport?
                    </h3>
                    <div className="space-y-2">
                      {FUTURE_IMPACT_OPTIONS.map((option) => (
                        <label
                          key={option}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={futureImpactOptions.includes(option)}
                            onChange={() => toggleFutureImpact(option)}
                            className="w-4 h-4 text-gray-900 rounded focus:ring-2 focus:ring-gray-900"
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Consent Section */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="text-lg font-semibold mb-3">Consent</h2>

                <div className="space-y-3">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentChecks.informationAccurate}
                      onChange={(e) =>
                        setConsentChecks({
                          ...consentChecks,
                          informationAccurate: e.target.checked,
                        })
                      }
                      className="w-4 h-4 mt-0.5 text-[#7c3aed] rounded focus:ring-2 focus:ring-[#7c3aed]/30 accent-[#7c3aed]"
                    />
                    <span className="text-sm">
                      I confirm the information is accurate and I can share it
                      publicly on Pektus.
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentChecks.agreeToTerms}
                      onChange={(e) =>
                        setConsentChecks({
                          ...consentChecks,
                          agreeToTerms: e.target.checked,
                        })
                      }
                      className="w-4 h-4 mt-0.5 text-[#7c3aed] rounded focus:ring-2 focus:ring-[#7c3aed]/30 accent-[#7c3aed]"
                    />
                    <span className="text-sm">
                      I agree to the{" "}
                      <a
                        href="/legal#privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline font-medium"
                      >
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a
                        href="/legal#terms-of-use"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline font-medium"
                      >
                        Terms of Use
                      </a>
                      .
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentChecks.profileVisible}
                      onChange={(e) =>
                        setConsentChecks({
                          ...consentChecks,
                          profileVisible: e.target.checked,
                        })
                      }
                      className="w-4 h-4 mt-0.5 text-[#7c3aed] rounded focus:ring-2 focus:ring-[#7c3aed]/30 accent-[#7c3aed]"
                    />
                    <span className="text-sm">
                      I understand my profile will be visible to sponsors.
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentChecks.shareUpdates}
                      onChange={(e) =>
                        setConsentChecks({
                          ...consentChecks,
                          shareUpdates: e.target.checked,
                        })
                      }
                      className="w-4 h-4 mt-0.5 text-[#7c3aed] rounded focus:ring-2 focus:ring-[#7c3aed]/30 accent-[#7c3aed]"
                    />
                    <span className="text-sm">
                      I'm happy to share updates on how support is used.{" "}
                      <span className="text-gray-500 italic">(optional)</span>
                    </span>
                  </label>

                  <button
                    onClick={handleSubmit}
                    disabled={
                      !consentChecks.informationAccurate ||
                      !consentChecks.agreeToTerms ||
                      !consentChecks.profileVisible
                    }
                    className={`w-full py-4 rounded-2xl transition-all text-[15px] font-bold mt-4 flex items-center justify-center gap-2 ${
                      canSubmit
                        ? "bg-[#7c3aed] text-white hover:bg-[#6d28d9] shadow-[0_8px_32px_rgba(124,58,237,0.25)]"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Create Impact Profile <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* closes max-w-6xl inner */}
      </div>
      {/* closes bg-[#f8f9fc] form section */}

      {/* ── SAMPLE PROFILES ── */}
      <section className="bg-[#0a0a14] border-t border-white/5 py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <p className="text-[#f5c518] text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
              See how athletes create impact
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              What sponsors see when they discover you
            </h2>
            <p className="text-white/40 text-base">
              Real profiles from athletes already creating change in their
              communities
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: "Sarah Johnson",
                badge: "Individual Athlete",
                badgeColor: "bg-[#7c3aed]",
                meta: "Rugby · Amateur · Leeds, UK",
                sub: "Leeds Warriors RFC",
                tags: [
                  "Women in Sport",
                  "Grassroots Sport",
                  "Youth Development",
                ],
                story:
                  "I'm a rugby player from Leeds balancing work and training. Helping younger girls discover the sport through weekly clinics.",
                support: "Travel · Equipment · Competition Fees",
                impact: "Runs weekly rugby clinic for girls aged 12–16",
                photo:
                  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
              },
              {
                name: "South Asian Women's FC",
                badge: "Team / Club",
                badgeColor: "bg-emerald-600",
                meta: "Football · Amateur · Manchester, UK",
                sub: "30 athletes",
                tags: [
                  "Women in Sport",
                  "Inclusion & Accessibility",
                  "Community Health",
                ],
                story:
                  "A women's football team breaking barriers in South Asian communities, creating pathways for women who never had access to organised sport.",
                support: "Team Equipment · Kits / Uniforms · Competition Fees",
                impact:
                  "Hosting cultural outreach events to encourage South Asian women in sport",
                photo:
                  "https://images.unsplash.com/photo-1574629810360-7efbbe195018?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
              },
              {
                name: "Youth Basketball Initiative",
                badge: "Community",
                badgeColor: "bg-orange-600",
                meta: "Basketball · Grassroots · Birmingham, UK",
                sub: "40+ participants weekly",
                tags: [
                  "Youth Development",
                  "Mental Wellbeing",
                  "Inclusion & Accessibility",
                ],
                story:
                  "Inner-city youth basketball programme providing a safe space for young people to develop skills, confidence, and leadership.",
                support: "Venue Rental · Equipment Pool · Coaching Sessions",
                impact:
                  "Supporting 40+ youth aged 10–18 weekly, 70% from underserved backgrounds",
                photo:
                  "https://images.unsplash.com/photo-1546519638405-a9f33e5d9b37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
              },
            ].map((card) => (
              <div
                key={card.name}
                className="bg-[#13132a] border border-white/8 rounded-2xl overflow-hidden flex flex-col hover:border-[#7c3aed]/30 transition-all group"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={card.photo}
                    alt={card.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13132a]/80 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold text-white ${card.badgeColor}`}
                  >
                    {card.badge}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-white text-[16px] mb-0.5">
                    {card.name}
                  </h3>
                  <p className="text-white/40 text-[12px] mb-1">{card.meta}</p>
                  <p className="text-white/30 text-[11px] italic mb-3">
                    {card.sub}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${impactAreaClasses(tag, "dark")}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-white/50 text-[12px] leading-relaxed line-clamp-3 mb-3 flex-1">
                    {card.story}
                  </p>

                  <div className="pt-3 border-t border-white/6">
                    <p className="text-white/30 text-[11px] mb-1">
                      Support helps with
                    </p>
                    <p className="text-[#a78bfa] text-[12px] font-semibold">
                      {card.support}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-white/25 text-[12px] mt-8">
            These are example profiles. Real athletes and communities create
            their own unique stories.
          </p>
        </div>
      </section>
    </div>
  )
}
