import { useMemo, useState } from "react"
import {
  ArrowRight,
  Check,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
  Trophy,
} from "lucide-react"
import { useNavigate } from "react-router"
import {
  ProfileViewModel,
  profileRoute,
  profileSupportStatus,
  profileTotals,
} from "../services/profiles"
import { IMPACT_AREAS, impactAreaClasses } from "../utils/impactAreas"

export function ProfileDirectory({
  profiles,
  loading,
  demo = false,
  error = "",
}: {
  profiles: ProfileViewModel[]
  loading: boolean
  demo?: boolean
  error?: string
}) {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [sport, setSport] = useState("")
  const [location, setLocation] = useState("")
  const [impact, setImpact] = useState("")

  const sports = useMemo(
    () => Array.from(new Set(profiles.map((p) => p.sport))).sort(),
    [profiles],
  )
  const locations = useMemo(
    () => Array.from(new Set(profiles.map((p) => p.location))).sort(),
    [profiles],
  )
  const filtered = profiles.filter((profile) => {
    const search = query.trim().toLowerCase()
    if (
      search &&
      !`${profile.name} ${profile.sport} ${profile.location} ${profile.description}`
        .toLowerCase()
        .includes(search)
    )
      return false
    if (sport && profile.sport !== sport) return false
    if (location && profile.location !== location) return false
    if (impact && !profile.values.includes(impact)) return false
    return true
  })

  const selectClass =
    "h-11 appearance-none rounded-xl border border-white/10 bg-white/[0.05] pl-4 pr-10 text-sm font-medium text-white/75 outline-none transition-colors focus:border-[#7c3aed]"

  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-[430px] animate-pulse rounded-3xl border border-white/8 bg-white/[0.04]"
          />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-300/15 bg-red-300/[0.04] px-6 py-14 text-center">
        <ShieldCheck className="mx-auto size-7 text-red-200/70" />
        <h3 className="mt-4 text-xl font-bold text-white">
          Live profiles are temporarily unavailable
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/45">
          We could not verify the live profile service, so no cached or demo
          data has been substituted here.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-6 h-10 rounded-full border border-white/15 px-4 text-sm font-bold text-white"
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <>
      <div className="mb-8 rounded-2xl border border-white/8 bg-white/[0.035] p-4 backdrop-blur-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
          <label className="relative">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/30" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, sport or place"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.05] pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#7c3aed]"
            />
          </label>
          {[
            {
              value: sport,
              set: setSport,
              label: "All sports",
              options: sports,
            },
            {
              value: location,
              set: setLocation,
              label: "All locations",
              options: locations,
            },
            {
              value: impact,
              set: setImpact,
              label: "All impact areas",
              options: IMPACT_AREAS,
            },
          ].map((filter) => (
            <label key={filter.label} className="relative">
              <select
                value={filter.value}
                onChange={(event) => filter.set(event.target.value)}
                className={selectClass}
              >
                <option value="">{filter.label}</option>
                {filter.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-white/30" />
            </label>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <p className="text-xs text-white/35">
            {filtered.length} published{" "}
            {filtered.length === 1 ? "profile" : "profiles"}
          </p>
          {(query || sport || location || impact) && (
            <button
              onClick={() => {
                setQuery("")
                setSport("")
                setLocation("")
                setImpact("")
              }}
              className="text-xs font-semibold text-[#a78bfa]"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#7c3aed]/15">
            <Search className="size-5 text-[#a78bfa]" />
          </div>
          <h3 className="mt-5 text-xl font-bold text-white">
            {profiles.length === 0
              ? "The first live profiles are being prepared"
              : "No profiles match these filters"}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/45">
            {profiles.length === 0
              ? "Pektus is onboarding its first pilot athletes. You can explore the interactive demo in the meantime."
              : "Try clearing one or more filters to discover other opportunities."}
          </p>
          <button
            onClick={() =>
              profiles.length === 0
                ? navigate("/demo")
                : (setQuery(""), setSport(""), setLocation(""), setImpact(""))
            }
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white hover:bg-[#6d28d9]"
          >
            {profiles.length === 0 ? "Explore the demo" : "Clear filters"}
            <ArrowRight className="size-4" />
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((profile) => {
            const totals = profileTotals(profile)
            const percentage =
              totals.goal > 0
                ? Math.min(Math.round((totals.raised / totals.goal) * 100), 100)
                : 0
            const supportStatus = profileSupportStatus(profile)
            return (
              <article
                key={profile.id}
                onClick={() => navigate(profileRoute(profile, demo))}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-white/8 bg-[#131326] transition-all duration-300 hover:-translate-y-1 hover:border-[#7c3aed]/40 hover:shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
              >
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-[#2a155d] to-[#11152f]">
                  {profile.photo ? (
                    <img
                      src={profile.photo}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-6xl font-black text-white/15">
                        {profile.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131326] via-transparent to-black/15" />
                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 backdrop-blur-md">
                    {demo ? (
                      <span className="size-1.5 rounded-full bg-amber-300" />
                    ) : (
                      <ShieldCheck className="size-3 text-emerald-300" />
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                      {demo ? "Demo profile" : "Published profile"}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#c4b5fd]">
                        {profile.name}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/45">
                        <span className="flex items-center gap-1.5">
                          <Trophy className="size-3.5" />
                          {profile.sport}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="size-3.5" />
                          {profile.location}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#7c3aed]/25 bg-[#7c3aed]/10 px-2.5 py-1 text-[10px] font-bold text-[#c4b5fd]">
                      {profile.role}
                    </span>
                  </div>

                  <p className="mt-4 line-clamp-3 min-h-[60px] text-sm leading-relaxed text-white/50">
                    {profile.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {profile.values.slice(0, 3).map((value) => (
                      <span
                        key={value}
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${impactAreaClasses(value, "dark")}`}
                      >
                        {value}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-white/8 pt-4">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-white/40">
                        {profile.supportGoal || "Support needs being prepared"}
                      </span>
                      {totals.goal > 0 && (
                        <span className="font-bold text-white/65">
                          {percentage}%
                        </span>
                      )}
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span
                        className={`flex items-center gap-1.5 text-[11px] font-semibold ${
                          supportStatus === "Fully Funded"
                            ? "text-blue-300"
                            : "text-emerald-300"
                        }`}
                      >
                        <Check className="size-3.5" /> {supportStatus}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-[#c4b5fd]">
                        View profile{" "}
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </>
  )
}
