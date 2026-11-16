import {
  ArrowRight,
  Building2,
  Eye,
  ShieldCheck,
  UserRound,
} from "lucide-react"
import { useNavigate } from "react-router"
import { useSEO } from "../utils/seo"
import { DemoBanner } from "./DemoBanner"

export function DemoHomePage() {
  const navigate = useNavigate()
  useSEO({
    title: "Interactive Product Demo",
    description:
      "Explore the Pektus athlete and sponsor experience using clearly labelled example data.",
    canonical: "https://pektus.co.uk/demo",
    noIndex: true,
  })

  const journeys = [
    {
      icon: UserRound,
      title: "Athlete experience",
      body: "Start with the original athlete onboarding, then continue into the profile dashboard.",
      to: "/demo/athlete",
      accent: "from-[#7c3aed] to-indigo-500",
    },
    {
      icon: Building2,
      title: "Sponsor experience",
      body: "Preview sponsor onboarding, discovery and support-interest journeys safely.",
      to: "/demo/sponsor",
      accent: "from-blue-600 to-cyan-500",
    },
    {
      icon: Eye,
      title: "Public profile",
      body: "View the transparent public story sponsors and communities can share.",
      to: "/demo/a/sarah-johnson",
      accent: "from-emerald-600 to-teal-500",
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a14] pb-24 pt-16">
      <DemoBanner />
      <section className="relative overflow-hidden px-5 pb-14 pt-20 sm:px-8">
        <div className="absolute inset-x-0 top-0 mx-auto h-96 max-w-5xl bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.22),transparent_65%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[#7c3aed]/30 bg-[#7c3aed]/15">
            <ShieldCheck className="size-6 text-[#c4b5fd]" />
          </div>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a78bfa]">
            Safe interactive environment
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Experience Pektus from every perspective.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/55">
            Explore polished example journeys without creating records, sending
            emails, uploading evidence or changing live funding totals.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-3 sm:px-8">
        {journeys.map(({ icon: Icon, title, body, to, accent }) => (
          <button
            key={title}
            onClick={() => navigate(to)}
            className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-left transition-all hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
          >
            <div
              className={`flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent}`}
            >
              <Icon className="size-5 text-white" />
            </div>
            <h2 className="mt-6 text-xl font-bold text-white">{title}</h2>
            <p className="mt-2 min-h-16 text-sm leading-relaxed text-white/50">
              {body}
            </p>
            <span className="mt-6 flex items-center gap-2 text-sm font-bold text-[#c4b5fd]">
              Start journey{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </section>

      <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center rounded-3xl border border-white/8 bg-white/[0.025] px-6 py-8 text-center sm:flex-row sm:text-left">
        <div className="flex-1">
          <h3 className="font-bold text-white">Ready to use real data?</h3>
          <p className="mt-1 text-sm text-white/45">
            Create your profile or browse live published opportunities.
          </p>
        </div>
        <div className="mt-5 flex gap-3 sm:mt-0">
          <button
            onClick={() => navigate("/community")}
            className="h-10 rounded-full border border-white/15 px-4 text-sm font-bold text-white"
          >
            View community
          </button>
          <button
            onClick={() => navigate("/athlete")}
            className="h-10 rounded-full bg-[#7c3aed] px-4 text-sm font-bold text-white"
          >
            Create profile
          </button>
        </div>
      </div>
    </div>
  )
}
