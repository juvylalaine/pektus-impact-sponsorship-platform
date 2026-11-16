import { MapPin, Trophy, Target, Heart, TrendingUp } from "lucide-react"
import { CURRENCIES, getCurrencyCodeFromCountry } from "../utils/currency"
import { impactAreaClasses } from "../utils/impactAreas"

interface ShareCardProps {
  name: string
  sport: string
  level?: string
  location: string
  impactAreas: string[]
  supportGoal: string
  profileUrl: string
  role?: string
  communityImpact?: string
  // Support goals with amounts
  travelAmount?: number
  equipmentAmount?: number
  trainingNutritionAmount?: number
  competitionFeesAmount?: number
  currencyCode?: string
}

export function ShareCard({
  name,
  sport,
  level,
  location,
  impactAreas,
  supportGoal,
  profileUrl,
  role = "Athlete",
  communityImpact,
  travelAmount,
  equipmentAmount,
  trainingNutritionAmount,
  competitionFeesAmount,
  currencyCode,
}: ShareCardProps) {
  // Get currency from location if not provided
  const athleteCurrencyCode =
    currencyCode ||
    getCurrencyCodeFromCountry(location.split(",").pop()?.trim() || "UK")
  const currency = CURRENCIES[athleteCurrencyCode]
  const currencySymbol = currency?.symbol || "£"

  // Calculate total support needed
  const totalNeeded =
    (travelAmount || 0) +
    (equipmentAmount || 0) +
    (trainingNutritionAmount || 0) +
    (competitionFeesAmount || 0)

  // Build support goals list
  const supportGoals = [
    travelAmount && { name: "Travel", amount: travelAmount },
    equipmentAmount && { name: "Equipment", amount: equipmentAmount },
    trainingNutritionAmount && {
      name: "Training",
      amount: trainingNutritionAmount,
    },
    competitionFeesAmount && { name: "Fees", amount: competitionFeesAmount },
  ].filter(Boolean) as { name: string; amount: number }[]

  return (
    <div className="w-full max-w-[600px] mx-auto aspect-square">
      {/* Premium Square Card - Sponsor-Enticing Design */}
      <div className="relative h-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl sm:rounded-3xl p-1 shadow-2xl">
        <div className="h-full bg-white rounded-[14px] sm:rounded-[22px] p-4 sm:p-6 md:p-8 flex flex-col">
          {/* Header with Role Badge */}
          <div className="mb-3 sm:mb-4">
            {/* Role Badge - Top Right on Mobile */}
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 flex-1 min-w-0 pr-2">
                {name}
              </h1>
              <span
                className={`flex-shrink-0 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-bold shadow-lg whitespace-nowrap ${
                  role === "Individual Athlete"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                    : role === "Team/Club"
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white"
                      : "bg-gradient-to-r from-orange-600 to-amber-600 text-white"
                }`}
              >
                {role === "Individual Athlete" ? "Athlete" : role}
              </span>
            </div>

            {/* Sport and Location - Stack on very small screens */}
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
                <Trophy className="w-3 sm:w-3.5 h-3 sm:h-3.5 flex-shrink-0" />
                <span className="font-medium truncate">{sport}</span>
                {level && (
                  <>
                    <span className="text-gray-400 hidden xs:inline">•</span>
                    <span className="truncate hidden xs:inline">{level}</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
                <MapPin className="w-3 sm:w-3.5 h-3 sm:h-3.5 flex-shrink-0" />
                <span className="truncate">{location}</span>
              </div>
            </div>
          </div>

          {/* Impact Areas - Compact */}
          <div className="mb-3 sm:mb-4">
            <div className="flex items-center gap-1.5 mb-1.5 sm:mb-2">
              <Target className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-indigo-600" />
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                Impact
              </h2>
            </div>
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {impactAreas.slice(0, 3).map((area) => {
                return (
                  <span
                    key={area}
                    className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-semibold border ${impactAreaClasses(area)}`}
                  >
                    {area}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Support Goals - Prominent with Amounts */}
          <div className="flex-1 mb-3 sm:mb-4">
            <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 border-indigo-200 h-full flex flex-col">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <h3 className="text-xs font-bold text-indigo-900 uppercase tracking-wide">
                  Support Needed
                </h3>
                <div className="flex items-center gap-1 px-1.5 sm:px-2 py-0.5 bg-green-100 border border-green-300 rounded-full">
                  <TrendingUp className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-green-700" />
                  <span className="text-xs font-bold text-green-700">Open</span>
                </div>
              </div>

              {totalNeeded > 0 ? (
                <>
                  <div className="mb-2 sm:mb-3">
                    <div className="text-2xl sm:text-3xl md:text-4xl font-black text-indigo-900 mb-0.5 sm:mb-1">
                      {currencySymbol}
                      {totalNeeded.toLocaleString()}
                    </div>
                    <p className="text-xs text-indigo-700 font-medium">
                      Total support goal
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2 flex-1">
                    {supportGoals.map((goal) => (
                      <div
                        key={goal.name}
                        className="bg-white/70 rounded-lg p-1.5 sm:p-2 border border-indigo-100"
                      >
                        <p className="text-xs font-bold text-indigo-900">
                          {currencySymbol}
                          {goal.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-600 truncate">
                          {goal.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <p className="text-xs sm:text-sm text-gray-600 text-center">
                    {supportGoal}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Community Impact */}
          {communityImpact && (
            <div className="mb-3 sm:mb-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg sm:rounded-xl p-2.5 sm:p-3 border border-amber-200">
              <div className="flex items-start gap-1.5 sm:gap-2">
                <Heart className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-amber-700 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-amber-900 uppercase tracking-wide mb-0.5 sm:mb-1">
                    Community Impact
                  </p>
                  <p className="text-xs text-gray-700 leading-relaxed line-clamp-2">
                    {communityImpact}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Footer - Profile URL & Branding */}
          <div className="border-t-2 border-gray-200 pt-2.5 sm:pt-3 mt-auto">
            <div className="flex items-end justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-0.5">
                  View Profile
                </p>
                <p className="text-xs text-indigo-600 font-bold truncate">
                  {profileUrl}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-lg sm:text-xl md:text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                  Pektus
                </p>
                <p className="text-xs text-gray-500 font-semibold whitespace-nowrap hidden sm:block">
                  Unlock access. Protect potential.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
