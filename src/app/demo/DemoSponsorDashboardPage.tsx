import { BarChart3, HandHeart, Users } from "lucide-react"
import { ProfileDirectory } from "../components/ProfileDirectory"
import { useSEO } from "../utils/seo"
import { DemoBanner } from "./DemoBanner"
import { DEMO_PROFILES } from "./data"

export function DemoSponsorDashboardPage() {
  useSEO({
    title: "Demo Sponsor Dashboard",
    description: "Example sponsor dashboard using non-live data.",
    noIndex: true,
  })
  return (
    <div className="min-h-screen bg-[#0a0a14] pb-24 pt-16">
      <DemoBanner />
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a78bfa]">
          Sponsor workspace
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Find the right opportunity.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/50">
          A preview of how sponsors discover needs, compare impact areas and
          express interest without affecting live records.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Users,
              value: DEMO_PROFILES.length,
              label: "Example profiles",
            },
            { icon: HandHeart, value: "£1.2k", label: "Illustrative interest" },
            { icon: BarChart3, value: "6", label: "Impact areas" },
          ].map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/8 bg-white/[0.035] p-5"
            >
              <Icon className="size-5 text-[#a78bfa]" />
              <p className="mt-4 text-2xl font-extrabold text-white">{value}</p>
              <p className="mt-1 text-xs text-white/40">{label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <ProfileDirectory profiles={DEMO_PROFILES} loading={false} demo />
      </section>
    </div>
  )
}
