import { useState, useEffect } from "react"
import { useSEO } from "../utils/seo"
import { ResourceCard } from "../components/ResourceCard"
import { ResourceDetailView } from "../components/ResourceDetailView"
import { Search, MapPin, Filter } from "lucide-react"
import { SharedCTA } from "../components/SharedCTA"

const MOCK_RESOURCES = [
  {
    id: "1",
    title: "Community Sports Hall",
    description:
      "Large indoor sports facility available for training sessions, team practices, and events. Fully equipped with changing rooms, showers, and basic equipment storage.",
    sponsorName: "Manchester City Council",
    sponsorType: "Foundation",
    resourceTypes: ["Venue / Space"],
    location: {
      city: "Manchester",
      country: "United Kingdom",
    },
    availability: "Weekday evenings, Weekends",
    capacity: "50 people",
    impactAreas: ["Youth Development", "Grassroots Sport"],
    featured: false,
  },
  {
    id: "2",
    title: "Professional Coaching Sessions",
    description:
      "Free coaching and training sessions for athletes and teams. Specializing in football, athletics, and basketball. Sessions include technique training, conditioning, and mental preparation.",
    sponsorName: "Elite Sports Academy",
    sponsorType: "Company / Brand",
    resourceTypes: ["Coaching / Training Services"],
    location: {
      city: "London",
      country: "United Kingdom",
    },
    availability: "Flexible scheduling",
    capacity: "10-15 athletes per session",
    impactAreas: ["Youth Development", "Grassroots Sport", "Mental Wellbeing"],
    featured: true,
  },
  {
    id: "3",
    title: "Sports Nutrition & Supplements",
    description:
      "Monthly supply of high-quality sports nutrition products including protein supplements, recovery drinks, vitamins, and energy products. Personalized nutrition consultation included.",
    sponsorName: "NutriSport UK",
    sponsorType: "Company / Brand",
    resourceTypes: ["Supplements / Nutrition"],
    location: {
      city: "Birmingham",
      country: "United Kingdom",
    },
    availability: "Monthly delivery",
    capacity: "Up to 20 athletes",
    impactAreas: ["Grassroots Sport", "Community Health"],
    featured: true,
  },
  {
    id: "4",
    title: "Training Equipment Package",
    description:
      "Complete training equipment package including resistance bands, weights, agility cones, speed ladders, and more. Perfect for individual athletes or small teams.",
    sponsorName: "Sarah Williams",
    sponsorType: "Individual",
    resourceTypes: ["Equipment"],
    location: {
      city: "Leeds",
      country: "United Kingdom",
    },
    availability: "One-time provision",
    capacity: "1-5 athletes",
    impactAreas: ["Grassroots Sport", "Youth Development"],
    featured: false,
  },
  {
    id: "5",
    title: "Team Transport Van",
    description:
      "Access to a 12-seater team van for away games and competitions. Includes driver and fuel. Available for local and regional travel within 100-mile radius.",
    sponsorName: "Bristol Community Foundation",
    sponsorType: "Foundation",
    resourceTypes: ["Transport"],
    location: {
      city: "Bristol",
      country: "United Kingdom",
    },
    availability: "Weekends, subject to booking",
    capacity: "12 passengers",
    impactAreas: ["Youth Development", "Grassroots Sport", "Community Health"],
    featured: false,
  },
  {
    id: "6",
    title: "Social Media & Content Creation",
    description:
      "Professional photography, videography, and social media management for athletes and teams. Includes content creation, posting schedule, and engagement strategy.",
    sponsorName: "Inspire Media Group",
    sponsorType: "Company / Brand",
    resourceTypes: ["Media / Marketing Support"],
    location: {
      city: "Edinburgh",
      country: "United Kingdom",
    },
    availability: "Ongoing monthly service",
    capacity: "2-3 athletes/teams",
    impactAreas: [
      "Women in Sport",
      "Mental Wellbeing",
      "Inclusion & Accessibility",
    ],
    featured: true,
  },
]

const RESOURCE_TYPE_OPTIONS = [
  "Venue / Space",
  "Equipment",
  "Supplements / Nutrition",
  "Coaching / Training Services",
  "Transport",
  "Media / Marketing Support",
  "Other",
]

const IMPACT_AREA_OPTIONS = [
  "Youth Development",
  "Women in Sport",
  "Grassroots Sport",
  "Community Health",
  "Mental Wellbeing",
  "Inclusion & Accessibility",
]

export function ResourcesPage() {
  useSEO({
    title: "Resources — Funding, Grants & Support for Athletes",
    description:
      "Browse funding opportunities, grants, equipment schemes, and support resources for athletes, clubs, and community sport organisations across the UK.",
    keywords:
      "sports funding, athlete grants, sports resources, community sport funding, equipment grants, sports bursary UK",
    canonical: "https://pektus.co.uk/resources",
  })
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedResourceTypes, setSelectedResourceTypes] = useState<string[]>(
    [],
  )
  const [selectedImpactAreas, setSelectedImpactAreas] = useState<string[]>([])
  const [locationFilter, setLocationFilter] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedResource, setSelectedResource] =
    useState<typeof MOCK_RESOURCES[0] | null>(null)
  const [resources, setResources] = useState(MOCK_RESOURCES)

  // Filter resources based on search and filters
  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      searchQuery === "" ||
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.sponsorName.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesResourceType =
      selectedResourceTypes.length === 0 ||
      selectedResourceTypes.some((type) =>
        resource.resourceTypes.includes(type),
      )

    const matchesImpactArea =
      selectedImpactAreas.length === 0 ||
      selectedImpactAreas.some((area) => resource.impactAreas.includes(area))

    const matchesLocation =
      locationFilter === "" ||
      resource.location.city
        .toLowerCase()
        .includes(locationFilter.toLowerCase()) ||
      resource.location.country
        .toLowerCase()
        .includes(locationFilter.toLowerCase())

    return (
      matchesSearch &&
      matchesResourceType &&
      matchesImpactArea &&
      matchesLocation
    )
  })

  // Sort: featured first, then alphabetically
  const sortedResources = [...filteredResources].sort((a, b) => {
    if (a.featured && !b.featured) return -1
    if (!a.featured && b.featured) return 1
    return a.title.localeCompare(b.title)
  })

  const toggleResourceType = (type: string) => {
    setSelectedResourceTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    )
  }

  const toggleImpactArea = (area: string) => {
    setSelectedImpactAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area],
    )
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedResourceTypes([])
    setSelectedImpactAreas([])
    setLocationFilter("")
  }

  const activeFilterCount =
    selectedResourceTypes.length +
    selectedImpactAreas.length +
    (locationFilter ? 1 : 0)

  if (selectedResource) {
    return (
      <ResourceDetailView
        resource={selectedResource}
        onBack={() => setSelectedResource(null)}
      />
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        {/* Hero Section */}
        <div className="backdrop-blur-md bg-white/40 border-b border-white/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Discover Resources
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                Find spaces, services, and support from sponsors ready to back
                your journey
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources, sponsors, or locations..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm text-base"
                />
              </div>

              {/* Filter Toggle */}
              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    showFilters || activeFilterCount > 0
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white/90 text-gray-700 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-white text-indigo-600 rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-600 hover:text-gray-900 underline"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        {showFilters && (
          <div className="backdrop-blur-md bg-white/60 border-b border-white/60">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="space-y-6">
                {/* Resource Type Filter */}
                <div>
                  <h3 className="font-semibold text-sm text-gray-700 mb-3">
                    Resource Type
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {RESOURCE_TYPE_OPTIONS.map((type) => {
                      const isSelected = selectedResourceTypes.includes(type)
                      return (
                        <button
                          key={type}
                          onClick={() => toggleResourceType(type)}
                          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                            isSelected
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                              : "bg-white/80 text-gray-600 border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {type}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Impact Area Filter */}
                <div>
                  <h3 className="font-semibold text-sm text-gray-700 mb-3">
                    Impact Area
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {IMPACT_AREA_OPTIONS.map((area) => {
                      const isSelected = selectedImpactAreas.includes(area)
                      return (
                        <button
                          key={area}
                          onClick={() => toggleImpactArea(area)}
                          className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                            isSelected
                              ? "bg-purple-600 text-white border-purple-600 shadow-md"
                              : "bg-white/80 text-gray-600 border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {area}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Location Filter */}
                <div>
                  <h3 className="font-semibold text-sm text-gray-700 mb-3">
                    Location
                  </h3>
                  <div className="relative max-w-xs">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      placeholder="City or country"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600 text-sm">
              {sortedResources.length}{" "}
              {sortedResources.length === 1 ? "resource" : "resources"}{" "}
              available
            </p>
          </div>

          {/* Resource Grid */}
          {sortedResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onClick={() => setSelectedResource(resource)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No resources found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 font-medium transition-all shadow-md"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
      <SharedCTA />
    </>
  )
}
