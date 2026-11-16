import { useState, useEffect } from "react"
import { SupportModal } from "./SupportModal"
import { ShareModal } from "./ShareModal"
import { projectId } from "/utils/supabase/info"
import { useAuth } from "../context/AuthContext"
import { ExperienceMode, ProfileViewModel } from "../services/profiles"
import {
  detectSponsorCurrency,
  convertCurrency,
  getCurrencyCodeFromCountry,
  CURRENCIES,
} from "../utils/currency"
import { impactAreaClasses } from "../utils/impactAreas"
import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  CircleDollarSign,
  HeartHandshake,
  MapPin,
  ReceiptText,
  Share2,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react"

interface TimelineEvent {
  date: string
  relativeDate: string
  title: string
  description: string
  icon: string
  type: string
  bgColor: string
  iconBg: string
  dotColor: string
  timestamp: string
}

interface AthleteProfileViewProps {
  athlete: ProfileViewModel
  viewerType: "athlete" | "sponsor"
  supportStatus: "Open for Support" | "Fully Funded"
  onBack: () => void
  onSupport?: (category: string) => void
  onDiscoverAthletes?: () => void
  isNewProfile?: boolean
  mode?: ExperienceMode
}

const ROLE_STYLES: Record<string, string> = {
  "Individual Athlete": "bg-[#7c3aed]/15 text-[#a78bfa] border-[#7c3aed]/30",
  Coach: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Team Manager": "bg-amber-500/15 text-amber-300 border-amber-500/30",
}

const TIMELINE_ICON_COLORS: Record<string, { bg: string; dot: string }> = {
  training: { bg: "bg-blue-100", dot: "bg-blue-500" },
  community: { bg: "bg-emerald-100", dot: "bg-emerald-500" },
  receipt: { bg: "bg-purple-100", dot: "bg-purple-500" },
  support: { bg: "bg-[#7c3aed]/10", dot: "bg-[#7c3aed]" },
  milestone: { bg: "bg-gray-100", dot: "bg-gray-400" },
}

const CAT_COLORS = [
  "bg-[#7c3aed]",
  "bg-blue-500",
  "bg-pink-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-indigo-500",
]

export function AthleteProfileView({
  athlete,
  viewerType,
  supportStatus,
  onBack,
  isNewProfile = false,
  mode = "live",
}: AthleteProfileViewProps) {
  const { session } = useAuth()
  const [updateText, setUpdateText] = useState("")
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<{
    name: string
    goal: number
    raised: number
    currencyCode: string
  } | null>(null)
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([])
  const [isLoadingTimeline, setIsLoadingTimeline] = useState(true)
  const [viewerCurrency, setViewerCurrency] = useState("GBP")
  const [showConversion, setShowConversion] = useState(false)
  const [demoPosted, setDemoPosted] = useState(false)

  const athleteCurrencyCode =
    athlete.currencyCode ||
    getCurrencyCodeFromCountry(
      athlete.location.split(",").pop()?.trim() || "UK",
    )
  const athleteCurrency = CURRENCIES[athleteCurrencyCode]
  const isNewAthlete =
    supportStatus === "Open for Support" && viewerType === "athlete"
  const supportEnabled = mode === "demo" || athlete.source !== "legacy"

  useEffect(() => {
    if (viewerType === "sponsor") {
      const detected = detectSponsorCurrency()
      setViewerCurrency(detected)
      setShowConversion(detected !== athleteCurrencyCode)
    } else {
      setViewerCurrency(athleteCurrencyCode)
      setShowConversion(false)
    }
  }, [viewerType, athleteCurrencyCode])

  const impactTimeline: TimelineEvent[] = [
    {
      date: "March 8",
      relativeDate: "2 days ago",
      title: "Training Update",
      description: "Completed 8km endurance session today.",
      icon: "🏃",
      type: "training",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
      dotColor: "bg-blue-600",
      timestamp: "2023-03-08T12:00:00Z",
    },
    {
      date: "March 7",
      relativeDate: "3 days ago",
      title: "Community Update",
      description: "Hosted rugby clinic for 12 girls aged 12–16.",
      icon: "🤝",
      type: "community",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
      dotColor: "bg-green-600",
      timestamp: "2023-03-07T12:00:00Z",
    },
    {
      date: "March 6",
      relativeDate: "4 days ago",
      title: "Receipt uploaded",
      description: "Creatine for training (£20)",
      icon: "🧾",
      type: "receipt",
      bgColor: "bg-white",
      iconBg: "bg-purple-100",
      dotColor: "bg-purple-600",
      timestamp: "2023-03-06T12:00:00Z",
    },
    {
      date: "March 5",
      relativeDate: "5 days ago",
      title: "£20 received for Equipment",
      description: "Anonymous sponsor · Discipline",
      icon: "💰",
      type: "support",
      bgColor: "bg-white",
      iconBg: "bg-indigo-100",
      dotColor: "bg-indigo-600",
      timestamp: "2023-03-05T12:00:00Z",
    },
    {
      date: "March 3",
      relativeDate: "1 week ago",
      title: "Profile created",
      description: "Journey started on Pektus",
      icon: "✨",
      type: "milestone",
      bgColor: "bg-white",
      iconBg: "bg-gray-100",
      dotColor: "bg-gray-400",
      timestamp: "2023-03-03T12:00:00Z",
    },
  ]

  const getRelativeTimeString = (date: Date): string => {
    const diffMs = Date.now() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)
    const diffWeeks = Math.floor(diffDays / 7)
    const diffMonths = Math.floor(diffDays / 30)
    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    if (diffWeeks < 4) return `${diffWeeks}w ago`
    return `${diffMonths}mo ago`
  }

  useEffect(() => {
    const fetchTimeline = async () => {
      if (mode === "demo") {
        setTimelineEvents(impactTimeline)
        setIsLoadingTimeline(false)
        return
      }
      try {
        const events: TimelineEvent[] = []
        if (athlete.createdAt) {
          const d = new Date(athlete.createdAt)
          events.push({
            date: d.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
            relativeDate: getRelativeTimeString(d),
            title: "Profile created",
            description: "Journey started on Pektus",
            icon: "✨",
            type: "milestone",
            bgColor: "bg-white",
            iconBg: "bg-gray-100",
            dotColor: "bg-gray-400",
            timestamp: athlete.createdAt,
          })
        }
        try {
          if (!session) throw new Error("No authenticated timeline access")
          const res = await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/timeline/${athlete.id}`,
            {
              headers: { Authorization: `Bearer ${session.access_token}` },
              signal: AbortSignal.timeout(5000),
            },
          )
          if (res.ok) {
            const data = await res.json()
            if (data.supportInterests) {
              data.supportInterests.forEach((i: any) => {
                const d = new Date(i.created_at)
                events.push({
                  date: d.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  }),
                  relativeDate: getRelativeTimeString(d),
                  title: `Support interest: ${i.category}`,
                  description: `${athleteCurrency.symbol}${i.amount}${
                    i.message ? ` · ${i.message}` : ""
                  }`,
                  icon: "💰",
                  type: "support",
                  bgColor: "bg-white",
                  iconBg: "bg-indigo-100",
                  dotColor: "bg-indigo-600",
                  timestamp: i.created_at,
                })
              })
            }
          }
        } catch {
          /* silent */
        }
        events.sort(
          (a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
        )
        setTimelineEvents(events)
      } catch {
        setTimelineEvents([])
      } finally {
        setIsLoadingTimeline(false)
      }
    }
    fetchTimeline()
  }, [athlete.id, athlete.createdAt, mode, session?.access_token])

  const getCategoriesByRole = () => {
    if (athlete.role === "Team/Club")
      return [
        {
          name: "Venue/Facility",
          goal: athlete.venueFacilityAmount || 0,
          raised: athlete.venueFacilityRaised || 0,
        },
        {
          name: "Team Equipment",
          goal: athlete.teamEquipmentAmount || 0,
          raised: athlete.teamEquipmentRaised || 0,
        },
        {
          name: "Competition Fees",
          goal: athlete.competitionFeesAmount || 0,
          raised: athlete.competitionFeesRaised || 0,
        },
        {
          name: "Group Travel",
          goal: athlete.groupTravelAmount || 0,
          raised: athlete.groupTravelRaised || 0,
        },
        {
          name: "Kits/Uniforms",
          goal: athlete.kitsUniformsAmount || 0,
          raised: athlete.kitsUniformsRaised || 0,
        },
        {
          name: "Coaching Staff",
          goal: athlete.coachingStaffCostsAmount || 0,
          raised: athlete.coachingStaffCostsRaised || 0,
        },
      ].filter((c) => c.goal > 0)
    if (athlete.role === "Community")
      return [
        {
          name: "Venue Rental",
          goal: athlete.venueSpaceRentalAmount || 0,
          raised: athlete.venueSpaceRentalRaised || 0,
        },
        {
          name: "Equipment Pool",
          goal: athlete.equipmentPoolAmount || 0,
          raised: athlete.equipmentPoolRaised || 0,
        },
        {
          name: "Coaching Sessions",
          goal: athlete.coachingSessionsAmount || 0,
          raised: athlete.coachingSessionsRaised || 0,
        },
        {
          name: "Events/Outreach",
          goal: athlete.eventsOutreachAmount || 0,
          raised: athlete.eventsOutreachRaised || 0,
        },
        {
          name: "Programme Delivery",
          goal: athlete.programmeDeliveryAmount || 0,
          raised: athlete.programmeDeliveryRaised || 0,
        },
      ].filter((c) => c.goal > 0)
    return [
      {
        name: "Equipment",
        goal: athlete.equipmentAmount || 0,
        raised: athlete.equipmentRaised || 0,
      },
      {
        name: "Travel",
        goal: athlete.travelAmount || 0,
        raised: athlete.travelRaised || 0,
      },
      {
        name: "Competition Fees",
        goal: athlete.competitionFeesAmount || 0,
        raised: athlete.competitionFeesRaised || 0,
      },
      {
        name: "Training & Nutrition",
        goal: athlete.trainingNutritionAmount || 0,
        raised: athlete.trainingNutritionRaised || 0,
      },
      {
        name: "Venue/Facility",
        goal: athlete.venueFacilityAmount || 0,
        raised: athlete.venueFacilityRaised || 0,
      },
    ].filter((c) => c.goal > 0)
  }

  const categories = getCategoriesByRole().map((c, i) => ({
    ...c,
    currencyCode: athleteCurrencyCode,
    percentage: c.goal > 0 ? Math.round((c.raised / c.goal) * 100) : 0,
    color: CAT_COLORS[i % CAT_COLORS.length],
  }))

  const totalGoal = categories.reduce((s, c) => s + c.goal, 0)
  const totalRaised = categories.reduce((s, c) => s + c.raised, 0)
  const overallPct =
    totalGoal > 0 ? Math.round((totalRaised / totalGoal) * 100) : 0

  const displayCurrency =
    viewerType === "sponsor" && showConversion
      ? viewerCurrency
      : athleteCurrencyCode
  const sym = CURRENCIES[displayCurrency]?.symbol ?? "£"

  const toDisplay = (amount: number) =>
    displayCurrency === athleteCurrencyCode
      ? amount
      : convertCurrency(amount, athleteCurrencyCode, displayCurrency)

  const roleStyle =
    ROLE_STYLES[athlete.role] ?? "bg-white/10 text-white/80 border-white/20"
  const TimelineIcon = ({ type }: { type: string }) => {
    const Icon =
      type === "training"
        ? Activity
        : type === "community"
          ? HeartHandshake
          : type === "receipt"
            ? ReceiptText
            : type === "support"
              ? CircleDollarSign
              : Sparkles
    return <Icon className="size-4 text-gray-600" />
  }

  return (
    <div className="min-h-screen bg-[#0a0a14]">
      {/* ── DARK HERO ──────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#7c3aed]/8 blur-[100px]" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-indigo-600/6 blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 pb-10">
          {/* Back + share row */}
          <div className="flex items-center justify-between mb-8">
            {isNewProfile ? (
              <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                <div className="size-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                  <svg className="size-3" fill="none" viewBox="0 0 12 12">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-emerald-400 text-sm font-semibold">
                  Profile created successfully
                </p>
              </div>
            ) : (
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors"
              >
                <ArrowLeft className="size-4" />
                Back
              </button>
            )}

            <button
              onClick={() => setIsShareModalOpen(true)}
              className="flex items-center gap-2 h-9 px-4 rounded-full bg-white/8 border border-white/12 text-white text-sm font-semibold hover:bg-white/12 transition-colors"
            >
              <Share2 className="size-3.5" />
              Share
            </button>
          </div>

          {/* Profile identity */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            {/* Avatar */}
            <div className="size-20 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-indigo-600 flex items-center justify-center shrink-0 shadow-[0_8px_24px_rgba(124,58,237,0.35)]">
              <span className="text-white font-extrabold text-3xl leading-none">
                {athlete.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-white font-extrabold text-[clamp(1.6rem,4vw,2.25rem)] tracking-tight leading-none">
                  {athlete.name}
                </h1>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${roleStyle}`}
                >
                  {athlete.role}
                </span>
                {supportStatus === "Open for Support" && (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold">
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open for Support
                  </span>
                )}
                {supportStatus === "Fully Funded" && (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-semibold">
                    Fully Funded
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-white/50 text-[13px]">
                <span className="flex items-center gap-1.5">
                  <Trophy className="size-3.5 text-white/30" />
                  {athlete.sport} · {athlete.level}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-white/30" />
                  {athlete.location}
                </span>
                {athlete.teamClub && (
                  <span className="flex items-center gap-1.5">
                    <Users className="size-3.5 text-white/30" />
                    {athlete.teamClub}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Impact tags */}
          {athlete.values.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {athlete.values.map((v) => (
                <span
                  key={v}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${impactAreaClasses(v, "dark")}`}
                >
                  {v}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── CONTENT ────────────────────────────────────────────────────────── */}
      <div className="bg-[#f8f8fc] min-h-screen">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8">
          {/* New profile welcome banner */}
          {isNewProfile && (
            <div className="bg-[#7c3aed]/5 border border-[#7c3aed]/15 rounded-2xl p-5 mb-6">
              <p className="font-bold text-[#0a0a14] text-[15px] mb-1">
                Welcome to Pektus!
              </p>
              <p className="text-gray-500 text-sm leading-relaxed mb-3">
                Your profile is now live. Here&rsquo;s what happens next:
              </p>
              <ul className="space-y-1.5 text-sm text-gray-600">
                {[
                  "Post updates about your training and community impact",
                  "Upload receipts when you receive support",
                  "Share your journey and build trust with sponsors",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="size-1.5 rounded-full bg-[#7c3aed] mt-1.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid md:grid-cols-[1fr_340px] gap-6">
            {/* ── LEFT COLUMN ── */}
            <div className="space-y-5">
              {/* Story */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  Story
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {athlete.description}
                </p>
              </div>

              {/* Community Impact */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  Community Impact
                </p>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {athlete.communityImpact}
                </p>
                {(athlete.numberOfAthletes || athlete.numberOfParticipants) && (
                  <div className="flex items-center gap-4">
                    <div className="bg-[#f8f8fc] border border-gray-100 rounded-xl px-5 py-3 text-center">
                      <p className="text-2xl font-extrabold text-[#7c3aed] leading-none mb-0.5">
                        {athlete.role === "Team/Club" &&
                        athlete.numberOfAthletes
                          ? athlete.numberOfAthletes
                          : athlete.numberOfParticipants}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        {athlete.role === "Team/Club"
                          ? "Athletes in Team"
                          : athlete.role === "Community"
                            ? "Participants"
                            : "Youth Reached"}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Impact Timeline */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-5">
                  Impact Timeline
                </p>

                {isLoadingTimeline ? (
                  <div className="flex justify-center py-6">
                    <div className="size-5 border-2 border-[#7c3aed] border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    {(isNewAthlete
                      ? [
                          {
                            date: new Date().toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            }),
                            relativeDate: "Just now",
                            title: "Profile created",
                            description: "Journey started on Pektus",
                            type: "milestone",
                            icon: "✨",
                            bgColor: "",
                            iconBg: "",
                            dotColor: "",
                            timestamp: new Date().toISOString(),
                          },
                        ]
                      : timelineEvents
                    ).map((event, i, arr) => {
                      const colors = TIMELINE_ICON_COLORS[event.type] ?? {
                        bg: "bg-gray-100",
                        dot: "bg-gray-400",
                      }
                      return (
                        <div key={i} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`size-9 rounded-xl ${colors.bg} flex items-center justify-center shrink-0`}
                            >
                              <TimelineIcon type={event.type} />
                            </div>
                            {i < arr.length - 1 && (
                              <div className="w-px flex-1 bg-gray-100 mt-2 min-h-[16px]" />
                            )}
                          </div>
                          <div className="flex-1 pb-1">
                            <div className="flex items-start justify-between mb-0.5">
                              <p className="text-[14px] font-semibold text-[#0a0a14]">
                                {event.title}
                              </p>
                              <span className="text-[11px] text-gray-400 ml-2 shrink-0">
                                {event.date}
                              </span>
                            </div>
                            <p className="text-[12px] text-gray-400 mb-1">
                              {event.relativeDate}
                            </p>
                            <p className="text-sm text-gray-600">
                              {event.description}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Post update — athlete view only */}
                {viewerType === "athlete" && mode === "demo" && (
                  <div className="mt-6 pt-5 border-t border-gray-100">
                    <p className="text-sm font-semibold text-[#0a0a14] mb-1">
                      Post Update
                    </p>
                    <p className="text-xs text-gray-400 mb-3">
                      Share progress, achievements, or challenges
                    </p>
                    <textarea
                      value={updateText}
                      onChange={(e) => setUpdateText(e.target.value)}
                      placeholder="What would you like to share?"
                      className="w-full h-24 px-4 py-3 rounded-xl bg-[#f8f8fc] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/30 focus:border-[#7c3aed] resize-none text-sm placeholder:text-gray-400 mb-3 transition-all"
                    />
                    <button
                      onClick={() => {
                        if (updateText.trim()) {
                          setUpdateText("")
                          setDemoPosted(true)
                        }
                      }}
                      disabled={!updateText.trim()}
                      className={`h-9 px-5 rounded-full text-sm font-semibold transition-colors ${
                        updateText.trim()
                          ? "bg-[#7c3aed] text-white hover:bg-[#6d28d9]"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      Post Update
                    </button>
                    {demoPosted && (
                      <p className="mt-2 text-xs font-medium text-emerald-600">
                        Demo update previewed. No live record was created.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div className="space-y-5">
              {/* Support Goals */}
              {supportStatus === "Open for Support" && (
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      {athlete.role === "Team/Club"
                        ? "Team Support Needs"
                        : athlete.role === "Community"
                          ? "Programme Needs"
                          : "Support Goals"}
                    </p>
                    {viewerType === "sponsor" &&
                      viewerCurrency !== athleteCurrencyCode && (
                        <button
                          onClick={() => setShowConversion(!showConversion)}
                          className="text-[11px] font-semibold text-[#7c3aed] hover:text-[#6d28d9] transition-colors"
                        >
                          {showConversion
                            ? `In ${athleteCurrency.code}`
                            : `In ${viewerCurrency}`}
                        </button>
                      )}
                  </div>

                  {/* Overall progress */}
                  <div className="mb-5">
                    <div className="flex items-baseline gap-1.5 mb-2">
                      <span className="text-3xl font-extrabold text-[#0a0a14]">
                        {sym}
                        {Math.round(toDisplay(totalRaised)).toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-400">
                        of {sym}
                        {Math.round(toDisplay(totalGoal)).toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-1.5">
                      <div
                        className="h-full bg-[#7c3aed] rounded-full transition-all duration-500"
                        style={{ width: `${overallPct}%` }}
                      />
                    </div>
                    <p className="text-[12px] text-gray-400 font-medium">
                      {overallPct}% funded
                    </p>
                  </div>

                  {/* Per-category */}
                  <div className="space-y-3">
                    {categories.map((cat) => {
                      const g = Math.round(toDisplay(cat.goal))
                      const r = Math.round(toDisplay(cat.raised))
                      const pct = cat.percentage
                      const funded = pct >= 100
                      return (
                        <div
                          key={cat.name}
                          className="bg-[#f8f8fc] border border-gray-100 rounded-xl p-4"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-[13px] font-semibold text-[#0a0a14]">
                              {cat.name}
                            </p>
                            {funded ? (
                              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                Funded
                              </span>
                            ) : (
                              <span className="text-[12px] font-semibold text-gray-500">
                                {sym}
                                {r} / {sym}
                                {g}
                              </span>
                            )}
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-3">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                funded ? "bg-emerald-500" : "bg-[#7c3aed]"
                              }`}
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                          {!funded && (
                            <button
                              onClick={() => {
                                if (supportEnabled) {
                                  setSelectedCategory(cat)
                                  setIsSupportModalOpen(true)
                                }
                              }}
                              disabled={!supportEnabled}
                              className={`w-full h-8 rounded-full text-[12px] font-bold transition-colors ${
                                supportEnabled
                                  ? "bg-[#7c3aed] text-white hover:bg-[#6d28d9]"
                                  : "cursor-not-allowed bg-gray-200 text-gray-500"
                              }`}
                            >
                              {supportEnabled
                                ? "Support"
                                : "Support activation pending"}
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {supportStatus === "Fully Funded" && (
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center py-10">
                  <div className="size-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                    <BadgeCheck className="size-8 text-blue-500" />
                  </div>
                  <h3 className="font-bold text-[#0a0a14] text-lg mb-1">
                    Fully Funded!
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {athlete.name.split(" ")[0]} has reached their funding goal.
                  </p>
                </div>
              )}

              {/* Example linked campaign — demo only */}
              {mode === "demo" && (
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                    Dual Impact
                  </p>
                  {isNewAthlete ? (
                    <div className="text-center py-4">
                      <div className="size-12 rounded-xl bg-[#f8f8fc] flex items-center justify-center mx-auto mb-3">
                        <HeartHandshake className="size-6 text-[#7c3aed]" />
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        Link fundraising campaigns to amplify your impact
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start gap-3 mb-4">
                        <div className="size-10 rounded-xl bg-[#0a0a14] flex items-center justify-center shrink-0">
                          <HeartHandshake className="size-5 text-white" />
                        </div>
                        <div>
                          <p className="text-[14px] font-semibold text-[#0a0a14] mb-0.5">
                            Running 100 miles in March for WWF
                          </p>
                          <p className="text-[13px] text-gray-500">
                            Supporting wildlife conservation through sport.
                          </p>
                        </div>
                      </div>
                      <button className="w-full h-9 rounded-full bg-[#0a0a14] text-white text-sm font-bold hover:bg-[#1a1a2e] transition-colors">
                        Donate via JustGiving
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Role-specific details */}
              {(athlete.role === "Team/Club" ||
                athlete.role === "Community") && (
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                    Details
                  </p>
                  <div className="space-y-2 text-sm">
                    {athlete.role === "Team/Club" &&
                      athlete.coachManagerName && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Coach/Manager</span>
                          <span className="font-medium text-[#0a0a14]">
                            {athlete.coachManagerName}
                          </span>
                        </div>
                      )}
                    {athlete.role === "Team/Club" &&
                      athlete.numberOfAthletes && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Athletes</span>
                          <span className="font-medium text-[#0a0a14]">
                            {athlete.numberOfAthletes}
                          </span>
                        </div>
                      )}
                    {athlete.role === "Community" && athlete.targetGroup && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Target Group</span>
                        <span className="font-medium text-[#0a0a14]">
                          {athlete.targetGroup}
                        </span>
                      </div>
                    )}
                    {athlete.role === "Community" && athlete.organiserName && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Organiser</span>
                        <span className="font-medium text-[#0a0a14]">
                          {athlete.organiserName}
                        </span>
                      </div>
                    )}
                    {athlete.role === "Community" &&
                      athlete.numberOfParticipants && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Participants</span>
                          <span className="font-medium text-[#0a0a14]">
                            {athlete.numberOfParticipants}
                          </span>
                        </div>
                      )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isSupportModalOpen && selectedCategory && (
        <SupportModal
          isOpen={isSupportModalOpen}
          onClose={() => setIsSupportModalOpen(false)}
          athleteName={athlete.name}
          athleteId={athlete.id}
          athleteSlug={athlete.slug}
          athleteCurrencyCode={athleteCurrencyCode}
          category={selectedCategory.name}
          goal={selectedCategory.goal}
          raised={selectedCategory.raised}
          mode={mode}
          athleteVerified={athlete.verified}
        />
      )}
      {isShareModalOpen && (
        <ShareModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          athlete={{ ...athlete, currencyCode: athleteCurrencyCode }}
          mode={mode}
        />
      )}
    </div>
  )
}
