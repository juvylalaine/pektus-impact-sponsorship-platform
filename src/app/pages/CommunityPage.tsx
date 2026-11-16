import { useEffect, useState } from "react"
import {
  ArrowRight,
  Building2,
  HandHeart,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react"
import { useNavigate } from "react-router"
import { ProfileDirectory } from "../components/ProfileDirectory"
import {
  CommunitySummary,
  fetchCommunitySummary,
  fetchPublicProfiles,
  ProfileViewModel,
} from "../services/profiles"
import { impactAreaClasses } from "../utils/impactAreas"
import { useSEO } from "../utils/seo"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1733850385501-588484482ba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=1800"

export function CommunityPage() {
  const navigate = useNavigate()
  const [profiles, setProfiles] = useState<ProfileViewModel[]>([])
  const [community, setCommunity] = useState<CommunitySummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useSEO({
    title: "Community",
    description:
      "Join athletes, teams, community programmes and values-led sponsors building fairer opportunities through sport.",
    canonical: "https://pektus.co.uk/community",
  })

  useEffect(() => {
    Promise.allSettled([fetchPublicProfiles(), fetchCommunitySummary()])
      .then(([profilesResult, communityResult]) => {
        if (profilesResult.status === "fulfilled")
          setProfiles(profilesResult.value)
        else setError("Unable to load live profiles")
        if (communityResult.status === "fulfilled")
          setCommunity(communityResult.value)
      })
      .finally(() => setLoading(false))
  }, [])

  const stats = [
    {
      icon: Users,
      value: community?.stats.foundingContributors,
      label: "Founding Contributors",
      detail: "People helping shape the Pektus pilot",
    },
    {
      icon: UserRound,
      value: community?.stats.athletes,
      label: "Athletes",
      detail: "Athletes with a Pektus profile",
    },
    {
      icon: HandHeart,
      value: community?.stats.sponsors ?? 0,
      label: "Sponsors",
      detail: "Organisations and businesses on board",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <section className="relative flex min-h-[76vh] items-end overflow-hidden px-5 pb-20 pt-32 sm:px-8">
        <img
          src={HERO_IMAGE}
          alt="A diverse community sports team together on a field"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a14] via-[#0a0a14]/78 to-[#0a0a14]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-transparent to-[#0a0a14]/35" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 backdrop-blur-md">
              <ShieldCheck className="size-3.5 text-emerald-300" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                Built around potential, not popularity
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Be part of something
              <br />
              <span className="text-[#f5c518]">that moves sport forward.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
              Pektus brings athletes, teams, community programmes and
              responsible sponsors together around transparent needs, shared
              values and measurable impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/athlete")}
                className="flex h-12 items-center gap-2 rounded-full bg-[#7c3aed] px-6 text-sm font-bold text-white hover:bg-[#6d28d9]"
              >
                Join as an athlete <ArrowRight className="size-4" />
              </button>
              <button
                onClick={() => navigate("/sponsor")}
                className="h-12 rounded-full border border-white/20 bg-white/8 px-6 text-sm font-bold text-white backdrop-blur-md hover:bg-white/12"
              >
                Join as a sponsor
              </button>
              <button
                onClick={() => navigate("/demo")}
                className="h-12 rounded-full px-4 text-sm font-bold text-[#c4b5fd] hover:text-white"
              >
                Try the demo
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto -mt-8 max-w-7xl px-5 pb-16 sm:px-8">
          <div className="grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] md:grid-cols-3">
            {stats.map(({ icon: Icon, value, label, detail }, index) => (
              <div
                key={label}
                className={`p-7 sm:p-8 ${
                  index
                    ? "border-t border-slate-200 md:border-l md:border-t-0"
                    : ""
                }`}
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-violet-100">
                  <Icon className="size-4 text-violet-700" />
                </div>
                <p className="mt-5 text-4xl font-extrabold tracking-tight text-[#111120]">
                  {loading || value === undefined
                    ? "—"
                    : value.toLocaleString()}
                </p>
                <p className="mt-1 text-sm font-bold text-[#111120]">{label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3ee] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-700">
                People creating impact
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111120] sm:text-4xl">
                Meet the athletes and programmes.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Published members share their real journeys and support needs
                directly from their Pektus profiles.
              </p>
            </div>
            <button
              onClick={() => navigate("/athlete")}
              className="flex items-center gap-2 text-sm font-bold text-violet-700"
            >
              Create your profile <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="rounded-[32px] bg-[#0a0a14] p-4 shadow-[0_30px_80px_rgba(15,23,42,0.16)] sm:p-7">
            <ProfileDirectory
              profiles={profiles}
              loading={loading}
              error={error}
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-9">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-700">
              Partners making opportunity possible
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111120] sm:text-4xl">
              Values-led sponsors belong here too.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Only sponsors who explicitly choose a public profile are
              showcased. Signup details remain private and only the aggregate
              contributor count is shared.
            </p>
          </div>
          {community?.sponsors.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {community.sponsors.map((sponsor) => (
                <article
                  key={sponsor.id}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-blue-100">
                      <Building2 className="size-5 text-blue-700" />
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Public partner
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#111120]">
                    {sponsor.organization_name || sponsor.name}
                  </h3>
                  <p className="mt-1 text-xs capitalize text-slate-500">
                    {sponsor.sponsor_type || "Pektus supporter"}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {(sponsor.preferred_impact_areas || [])
                      .slice(0, 4)
                      .map((area) => (
                        <span
                          key={area}
                          className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${impactAreaClasses(area)}`}
                        >
                          {area}
                        </span>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-blue-200 bg-blue-50 p-8 md:flex md:items-center md:justify-between">
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
                  <Building2 className="size-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-bold text-[#111120]">
                    Become a visible founding partner.
                  </h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">
                    Create a sponsor profile and explicitly choose public
                    visibility to show the community what impact you want to
                    support.
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate("/sponsor")}
                className="mt-5 h-11 rounded-full bg-blue-600 px-5 text-sm font-bold text-white md:mt-0"
              >
                Join as a sponsor
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#0a0a14] px-5 py-20 text-center sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-[#7c3aed]/25 bg-gradient-to-br from-[#7c3aed]/18 to-blue-500/8 px-6 py-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c4b5fd]">
            Every role matters
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Talent creates impact. Support creates possibility.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/50">
            Join a community building a fairer sponsorship system where sporting
            potential, community contribution and accountability matter more
            than follower count.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/athlete")}
              className="h-11 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white"
            >
              Create a profile
            </button>
            <button
              onClick={() => navigate("/sponsor")}
              className="h-11 rounded-full border border-white/15 px-5 text-sm font-bold text-white"
            >
              Support the community
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
