import { useEffect, useState } from "react"
import { BarChart3, HandHeart, ShieldCheck, Users } from "lucide-react"
import { ProfileDirectory } from "../components/ProfileDirectory"
import { fetchPublicProfiles, ProfileViewModel } from "../services/profiles"
import { useSEO } from "../utils/seo"

export function SponsorDashboardPage() {
  const [profiles, setProfiles] = useState<ProfileViewModel[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useSEO({
    title: "Sponsor Dashboard",
    description:
      "Discover published opportunities and manage your Pektus support activity.",
    noIndex: true,
  })

  useEffect(() => {
    fetchPublicProfiles()
      .then(setProfiles)
      .catch(() => setError("Unable to load live profiles"))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a14] pb-24 pt-24">
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-300">
              <ShieldCheck className="size-4" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                Secure sponsor workspace
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Support with clarity.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/50">
              Browse the same canonical needs shown on public profiles. Your
              support activity remains private to you, the profile owner and
              authorised Pektus reviewers.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                icon: Users,
                value: loading ? "—" : profiles.length,
                label: "Live profiles",
              },
              { icon: HandHeart, value: "0", label: "Active interests" },
              { icon: BarChart3, value: "0", label: "Verified outcomes" },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="min-w-28 rounded-2xl border border-white/8 bg-white/[0.035] p-4"
              >
                <Icon className="size-4 text-[#a78bfa]" />
                <p className="mt-3 text-xl font-extrabold text-white">
                  {value}
                </p>
                <p className="mt-1 text-[10px] text-white/35">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <ProfileDirectory profiles={profiles} loading={loading} error={error} />
      </section>
    </div>
  )
}
