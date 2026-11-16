import { useState } from "react"
import { useNavigate } from "react-router"
import { projectId } from "/utils/supabase/info"
import { useAuth } from "../context/AuthContext"
import { SponsorSignupSuccessModal } from "./SponsorSignupSuccessModal"
import { COUNTRIES } from "../utils/currency"
import { impactAreaClasses } from "../utils/impactAreas"

interface SponsorSignupSectionProps {
  onSignup?: () => void
  mode?: "live" | "demo"
}

const IMPACT_INTERESTS = [
  "Youth Development",
  "Women in Sport",
  "Grassroots Sport",
  "Community Health",
  "Mental Wellbeing",
  "Inclusion & Accessibility",
]

const SPONSOR_TYPES = ["Company / Brand", "Foundation", "Individual", "Other"]

const BUDGET_RANGES = [
  "Under £500",
  "£500 - £1,000",
  "£1,000 - £5,000",
  "£5,000 - £10,000",
  "£10,000+",
]

const SUPPORT_TYPES = [
  {
    value: "financial",
    label: "Financial Sponsorship",
    description: "Monetary support",
  },
  {
    value: "inkind",
    label: "Provide Resources (In-Kind)",
    description: "Spaces, services, products",
  },
  { value: "both", label: "Both", description: "Financial + Resources" },
]

const RESOURCE_TYPES = [
  "Venue / Space",
  "Equipment",
  "Supplements / Nutrition",
  "Coaching / Training Services",
  "Transport",
  "Media / Marketing Support",
  "Other",
]

export function SponsorSignupSection({
  onSignup,
  mode = "live",
}: SponsorSignupSectionProps) {
  const navigate = useNavigate()
  const { user, session, openAuthModal } = useAuth()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organisation: "",
    budgetRange: "",
    // In-kind support fields
    resourceTitle: "",
    resourceDescription: "",
    resourceCity: "",
    resourceCountry: "",
    resourceAvailability: "",
    resourceCapacity: "",
  })

  const [selectedType, setSelectedType] = useState("")
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [supportType, setSupportType] = useState("financial") // financial, inkind, both
  const [selectedResourceTypes, setSelectedResourceTypes] = useState<string[]>(
    [],
  )
  const [resourceVisible, setResourceVisible] = useState(false)
  const [featuredInterest, setFeaturedInterest] = useState(false)
  const [consentChecks, setConsentChecks] = useState({
    informationAccurate: false,
    agreeToTerms: false,
    profileVisible: false,
  })
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedName, setSubmittedName] = useState("")

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest],
    )
  }

  const toggleResourceType = (type: string) => {
    setSelectedResourceTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    )
  }

  // Check if we should show in-kind fields
  const showInKindFields = supportType === "inkind" || supportType === "both"

  const getImpactAreaColor = (area: string, isSelected: boolean) => {
    if (!isSelected) {
      return "bg-white/80 text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
    }

    return `${impactAreaClasses(area, "solid")} shadow-md`
  }

  const isFormValid =
    formData.fullName &&
    formData.email &&
    selectedType &&
    selectedInterests.length > 0 &&
    consentChecks.informationAccurate &&
    consentChecks.agreeToTerms

  const handleSubmit = async () => {
    if (isFormValid) {
      if (mode === "demo") {
        navigate("/demo/sponsor/dashboard")
        return
      }
      setIsSubmitting(true)

      try {
        // Gate on auth
        if (!user || !session) {
          const sponsorPayload = {
            full_name: formData.fullName,
            email: formData.email,
            organisation: formData.organisation,
            budget_range: formData.budgetRange,
            sponsor_type: selectedType,
            impact_areas: selectedInterests,
            support_type: supportType,
            resource_types: selectedResourceTypes,
            resource_title: formData.resourceTitle,
            resource_description: formData.resourceDescription,
            resource_city: formData.resourceCity,
            resource_country: formData.resourceCountry,
            resource_availability: formData.resourceAvailability,
            resource_capacity: formData.resourceCapacity,
            resource_visible: resourceVisible,
            featured_interest: featuredInterest,
            information_accurate: consentChecks.informationAccurate,
            agree_to_terms: consentChecks.agreeToTerms,
            profile_visible: consentChecks.profileVisible,
          }
          localStorage.setItem(
            "pektus_pending_submission",
            JSON.stringify({
              type: "sponsor",
              payload: sponsorPayload,
            }),
          )
          setIsSubmitting(false)
          openAuthModal("sponsor")
          return
        }

        const sponsorData = {
          full_name: formData.fullName,
          email: formData.email,
          organisation: formData.organisation,
          budget_range: formData.budgetRange,
          sponsor_type: selectedType,
          impact_areas: selectedInterests,
          support_type: supportType,
          resource_types: selectedResourceTypes,
          resource_title: formData.resourceTitle,
          resource_description: formData.resourceDescription,
          resource_city: formData.resourceCity,
          resource_country: formData.resourceCountry,
          resource_availability: formData.resourceAvailability,
          resource_capacity: formData.resourceCapacity,
          resource_visible: resourceVisible,
          featured_interest: featuredInterest,
          information_accurate: consentChecks.informationAccurate,
          agree_to_terms: consentChecks.agreeToTerms,
          profile_visible: consentChecks.profileVisible,
        }

        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/sponsors`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify(sponsorData),
          },
        )

        const result = await response.json()

        if (!result.success) {
          console.error("Backend error:", result.error)
          alert("Failed to create profile. Please try again.")
          setIsSubmitting(false)
          return
        }

        console.log("Sponsor signup successful:", result.sponsor)

        // Save name before resetting form
        setSubmittedName(formData.fullName)

        // Show success modal
        setShowSuccessModal(true)

        // Reset form
        setFormData({
          fullName: "",
          email: "",
          organisation: "",
          budgetRange: "",
          resourceTitle: "",
          resourceDescription: "",
          resourceCity: "",
          resourceCountry: "",
          resourceAvailability: "",
          resourceCapacity: "",
        })
        setSelectedType("")
        setSelectedInterests([])
        setSupportType("financial")
        setSelectedResourceTypes([])
        setResourceVisible(false)
        setFeaturedInterest(false)
        setConsentChecks({
          informationAccurate: false,
          agreeToTerms: false,
          profileVisible: false,
        })

        if (onSignup) onSignup()
      } catch (err) {
        console.error("Unexpected error:", err)
        alert("An error occurred. Please try again.")
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  return (
    <div className="backdrop-blur-md bg-white/70 rounded-2xl sm:rounded-3xl border border-white/70 shadow-2xl overflow-hidden relative px-4 sm:px-6 md:px-8 lg:px-[30px] py-8 sm:py-10 md:py-12 lg:py-[48px]">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-indigo-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-pink-200/30 to-blue-200/30 rounded-full blur-3xl -z-10"></div>

      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="font-bold mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-[36px]">
          Become a Founding Sponsor
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base md:text-[16px] text-center px-2">
          Support athletes creating real community impact through sport.
        </p>
      </div>

      {/* Form Grid */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-10">
        {/* Left Column - Basic Info */}
        <div className="space-y-6">
          <div>
            <h3 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">
              Basic Info
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
              Tell us about yourself or your organization
            </p>

            {/* Sponsor Type */}
            <div className="flex flex-wrap gap-3 sm:gap-5 mb-4 sm:mb-5">
              {SPONSOR_TYPES.map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="sponsorType"
                    checked={selectedType === type}
                    onChange={() => setSelectedType(type)}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 flex-shrink-0"
                  />
                  <span className="text-xs sm:text-sm">{type}</span>
                </label>
              ))}
            </div>
            <div className="space-y-4 sm:space-y-5">
              <div>
                <label className="block font-semibold mb-2 text-sm">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  placeholder=""
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-sm">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  placeholder=""
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-sm">
                  Organisation{" "}
                  <span className="text-gray-500 font-normal text-xs">
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  value={formData.organisation}
                  onChange={(e) =>
                    setFormData({ ...formData, organisation: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  placeholder="Optional for Individuals"
                />
              </div>
            </div>
          </div>

          {/* Support Type Selection */}
          <div>
            <h3 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">
              Support Type
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
              Choose how you'd like to contribute
            </p>
            <div className="space-y-2 sm:space-y-3">
              {SUPPORT_TYPES.map((type) => (
                <label
                  key={type.value}
                  className={`flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    supportType === type.value
                      ? "border-indigo-500 bg-indigo-50/50 shadow-sm"
                      : "border-gray-200 bg-white/90 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="supportType"
                    value={type.value}
                    checked={supportType === type.value}
                    onChange={(e) => setSupportType(e.target.value)}
                    className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 text-indigo-600 cursor-pointer flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm">{type.label}</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-0.5">
                      {type.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Conditional Resource Fields */}
          {showInKindFields && (
            <div className="space-y-6">
              {/* Resource Types */}
              <div>
                <h3 className="font-bold mb-2 sm:mb-3 text-base sm:text-lg">
                  Resource Type
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                  Select all that apply
                </p>
                <div className="flex flex-wrap gap-2">
                  {RESOURCE_TYPES.map((type) => {
                    const isSelected = selectedResourceTypes.includes(type)
                    return (
                      <button
                        key={type}
                        onClick={() => toggleResourceType(type)}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                          isSelected
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                            : "bg-white/80 text-gray-600 border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <span className="mr-1">{isSelected ? "✓" : "+"}</span>
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Resource Details */}
              <div className="space-y-4">
                <h3 className="font-bold text-base sm:text-lg">
                  Resource Details
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                  Describe what you're offering
                </p>

                <div>
                  <label className="block font-semibold mb-2 text-sm">
                    Resource Title
                  </label>
                  <input
                    type="text"
                    value={formData.resourceTitle}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        resourceTitle: e.target.value,
                      })
                    }
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                    placeholder="e.g., Community Sports Hall"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-sm">
                    Description
                  </label>
                  <textarea
                    value={formData.resourceDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        resourceDescription: e.target.value,
                      })
                    }
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all min-h-[80px] sm:min-h-[100px] text-sm"
                    placeholder="What you're offering, any conditions or requirements"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-2 text-sm">
                      City
                    </label>
                    <input
                      type="text"
                      value={formData.resourceCity}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          resourceCity: e.target.value,
                        })
                      }
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      placeholder="City"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-2 text-sm">
                      Country
                    </label>
                    <select
                      value={formData.resourceCountry}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          resourceCountry: e.target.value,
                        })
                      }
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                    >
                      <option value="">Select</option>
                      {COUNTRIES.map((country) => (
                        <option key={country.code} value={country.name}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-2 text-sm">
                      Availability
                    </label>
                    <input
                      type="text"
                      value={formData.resourceAvailability}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          resourceAvailability: e.target.value,
                        })
                      }
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      placeholder="e.g., Weekends"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-2 text-sm">
                      Capacity{" "}
                      <span className="text-gray-500 font-normal text-xs">
                        (optional)
                      </span>
                    </label>
                    <input
                      type="text"
                      value={formData.resourceCapacity}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          resourceCapacity: e.target.value,
                        })
                      }
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      placeholder="e.g., 50 people"
                    />
                  </div>
                </div>
              </div>

              {/* Visibility & Matching */}
              <div className="pt-2">
                <label className="flex items-start gap-2 sm:gap-3 cursor-pointer group p-3 sm:p-4 rounded-xl border border-gray-200 bg-white/90 hover:border-indigo-300 transition-all">
                  <input
                    type="checkbox"
                    checked={resourceVisible}
                    onChange={(e) => setResourceVisible(e.target.checked)}
                    className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-sm text-gray-900 block mb-1">
                      List on Resources page
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600">
                      Make this resource discoverable to athletes looking for
                      support
                    </span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Budget Range - Only show for financial or both */}
          {(supportType === "financial" || supportType === "both") && (
            <div>
              <h3 className="font-bold mb-2 sm:mb-3 text-base sm:text-lg">
                Budget Range
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                Optional - helps us match you with the right athletes
              </p>
              <select
                value={formData.budgetRange}
                onChange={(e) =>
                  setFormData({ ...formData, budgetRange: e.target.value })
                }
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
              >
                <option value="">Select range (optional)</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Right Column - Featured Partner + Impact Areas + Legal */}
        <div className="space-y-6">
          {/* Featured Partner Interest - Always visible */}
          <div>
            <h3 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">
              Premium Placement
            </h3>
            <label className="flex items-start gap-2 sm:gap-3 cursor-pointer group p-3 sm:p-4 rounded-xl border-2 border-indigo-200 bg-indigo-50/50 hover:border-indigo-300 transition-all">
              <input
                type="checkbox"
                checked={featuredInterest}
                onChange={(e) => setFeaturedInterest(e.target.checked)}
                className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="font-semibold text-sm text-gray-900 block mb-1">
                  ⭐ Featured Partner (Pilot Access)
                </span>
                <span className="text-xs sm:text-sm text-gray-600 block mb-1.5 sm:mb-2">
                  Become a promoted partner with priority visibility and early
                  access to athlete and community matching.
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 italic block">
                  Pilot pricing: £99/year (early partners only, pricing will
                  increase post-pilot)
                </span>
              </div>
            </label>
          </div>

          {/* Impact Areas */}
          <div>
            <h3 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">
              Impact Areas
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
              Select the causes you want to support
            </p>
            <div className="flex flex-wrap gap-2">
              {IMPACT_INTERESTS.map((interest) => {
                const isSelected = selectedInterests.includes(interest)
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                      isSelected
                        ? getImpactAreaColor(interest, isSelected) +
                          " scale-105"
                        : "bg-white/80 text-gray-600 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="mr-1.5">{isSelected ? "◆" : "◇"}</span>
                    {interest}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">
              Consent & Confirmation
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
              Please review and confirm
            </p>
            <div className="space-y-3 sm:space-y-4">
              <label className="flex items-start gap-2 sm:gap-3 cursor-pointer group p-2.5 sm:p-3 rounded-lg hover:bg-gray-50/50 transition-colors">
                <input
                  type="checkbox"
                  checked={consentChecks.informationAccurate}
                  onChange={(e) =>
                    setConsentChecks({
                      ...consentChecks,
                      informationAccurate: e.target.checked,
                    })
                  }
                  className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
                />
                <span className="text-xs sm:text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                  I confirm the information is accurate and I can share it
                  publicly on Pektus.
                </span>
              </label>

              <label className="flex items-start gap-2 sm:gap-3 cursor-pointer group p-2.5 sm:p-3 rounded-lg hover:bg-gray-50/50 transition-colors">
                <input
                  type="checkbox"
                  checked={consentChecks.agreeToTerms}
                  onChange={(e) =>
                    setConsentChecks({
                      ...consentChecks,
                      agreeToTerms: e.target.checked,
                    })
                  }
                  className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
                />
                <span className="text-xs sm:text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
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

              <label className="flex items-start gap-2 sm:gap-3 cursor-pointer group p-2.5 sm:p-3 rounded-lg hover:bg-gray-50/50 transition-colors">
                <input
                  type="checkbox"
                  checked={consentChecks.profileVisible}
                  onChange={(e) =>
                    setConsentChecks({
                      ...consentChecks,
                      profileVisible: e.target.checked,
                    })
                  }
                  className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
                />
                <span className="text-xs sm:text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                  <span className="font-medium">Optional:</span> publish my
                  sponsor name, type and selected impact areas on the Community
                  page. My email and contact details will remain private.
                </span>
              </label>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={handleSubmit}
              disabled={!isFormValid || isSubmitting}
              className={`w-full py-3.5 sm:py-4 px-6 rounded-full font-bold transition-all shadow-lg text-sm sm:text-[15px] ${
                isFormValid
                  ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-xl hover:scale-[1.02]"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Create Sponsor Profile"}
            </button>
            <p className="text-center text-xs sm:text-sm text-gray-500 mt-3">
              Takes less than 1 minute
            </p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <SponsorSignupSuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          sponsorName={submittedName}
        />
      )}
    </div>
  )
}
