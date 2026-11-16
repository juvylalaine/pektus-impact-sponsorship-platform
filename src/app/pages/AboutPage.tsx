import { useNavigate } from "react-router"
import { useSEO } from "../utils/seo"
import {
  CheckCircle2,
  ArrowRight,
  Users,
  Target,
  Globe,
  Heart,
} from "lucide-react"
import { SharedCTA } from "../components/SharedCTA"
import image_cd3fb0ee9df396d422b3b5d551e3bb8f5203bf6f from "figma:asset/cd3fb0ee9df396d422b3b5d551e3bb8f5203bf6f.png"

const RUGBY_IMG =
  "https://images.unsplash.com/photo-1496224027003-38fc92be458c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
const MEDAL_IMG =
  "https://images.unsplash.com/photo-1774557936653-dffe1becaf0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
const RUN_IMG =
  "https://images.unsplash.com/photo-1590333748338-d629e4564ad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"

const DIFFERENTIATORS = [
  "Ethical-by-design matching — values before visibility",
  "Transparency-first sponsorship facilitation",
  "Built for grassroots, women's, and underfunded sports",
  "Designed for long-term athlete wellbeing, not short-term hype",
  "Measurable impact + UN SDG alignment",
]

const STEPS = [
  {
    step: "01",
    title: "Apply or join the community",
    body: "Athletes, teams, and sponsors register and share their values, goals, and support needs.",
  },
  {
    step: "02",
    title: "Values-aligned opportunities are identified",
    body: "Pektus matches athletes and sponsors based on shared values and impact areas — not follower counts.",
  },
  {
    step: "03",
    title: "Transparent, ethical introductions",
    body: "Connections are made with clear expectations, consent-led communication, and full transparency.",
  },
]

export function AboutPage() {
  const navigate = useNavigate()
  useSEO({
    title: "About Us — Our Mission & Story",
    description:
      "Pektus is a research-led impact sponsorship platform built to ensure talent is never held back by circumstance. Learn about our mission, team, and values.",
    keywords:
      "about Pektus, sports sponsorship mission, impact platform, athlete support, sponsorship research",
    canonical: "https://pektus.co.uk/about",
  })

  const go = (to: string) => {
    navigate(to)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-[#0a0a14]">
      {/* ── HERO ── */}
      <section className="relative min-h-[65vh] flex items-center overflow-hidden pt-14 md:pt-16">
        <img
          src={RUGBY_IMG}
          alt="Female athlete"
          fetchpriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a14]/95 via-[#0a0a14]/75 to-[#0a0a14]/40" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-20">
          <div className="inline-block px-3 py-1 bg-white/10 border border-white/20 backdrop-blur-sm text-white/70 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            About Pektus
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-none tracking-tight mb-6 uppercase">
            The Impact
            <br />
            Sponsorship Platform
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-[#f5c518] bg-clip-text text-transparent">
              for Underserved &amp;
              <br className="sm:hidden" /> Emerging Athletes
            </span>
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl mb-8">
            Pektus bridges the gap between emerging athletes and values-driven
            brands — with an unwavering focus on fairness, gender equity, and
            transparency.
          </p>
          <p className="text-xs text-white/30 italic">
            Operating in early-access pilot mode · UK, Philippines &amp;
            selected international communities
          </p>
        </div>
      </section>

      {/* ── THE MEANING ── */}
      <section className="py-16 sm:py-20 bg-[#0f0f1e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4">
            Etymology
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-5">
            The meaning behind "Pektus"
          </h2>
          <p className="text-white/60 text-base sm:text-lg leading-relaxed">
            "Pektus" is a Filipino sporting term describing small, precise
            control movements that shape
            <strong className="text-white">
              {" "}
              direction, precision, and momentum
            </strong>
            . It also means <span className="italic">flick</span> or{" "}
            <span className="italic">finesse</span>. It's a metaphor for helping
            athletes move forward with purpose despite limited resources — every
            small act of support creates directional change.
          </p>
        </div>
      </section>

      {/* ── WHAT MAKES PEKTUS DIFFERENT ── */}
      <section className="py-16 sm:py-24 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4">
                Our Difference
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
                What makes Pektus different?
              </h2>
              <p className="text-white/50 mb-8 leading-relaxed">
                Most sponsorship platforms optimise for visibility. We optimise
                for values alignment, long-term athlete wellbeing, and
                measurable community outcomes.
              </p>
              <ul className="space-y-4">
                {DIFFERENTIATORS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f5c518] mt-0.5 shrink-0" />
                    <span className="text-white/80 font-medium text-sm sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img
                src={image_cd3fb0ee9df396d422b3b5d551e3bb8f5203bf6f}
                alt="Athlete training"
                loading="lazy"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW PEKTUS WORKS ── */}
      <section className="py-16 sm:py-20 bg-[#0f0f1e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4">
            Process
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-10">
            How Pektus Works
          </h2>
          <div className="space-y-4">
            {STEPS.map(({ step, title, body }) => (
              <div
                key={step}
                className="flex gap-5 sm:gap-7 items-start p-5 sm:p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/8 transition-colors"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-white/15 shrink-0 leading-none w-10 text-right">
                  {step}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                    {title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY PEKTUS EXISTS ── */}
      <section className="py-16 sm:py-24 bg-[#0a0a14] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div className="rounded-2xl overflow-hidden order-2 lg:order-1">
              <img
                src={MEDAL_IMG}
                alt="Sport recognition"
                loading="lazy"
                className="w-full object-cover aspect-video"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4">
                Why We Exist
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
                Talent is everywhere.
                <br />
                <span className="text-white/40">Opportunity isn't.</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-4 text-base sm:text-lg">
                Sponsorship is concentrated in the most visible leagues. Many
                athletes lack support for equipment, training, travel, and
                development.
                <strong className="text-white">
                  {" "}
                  We exist to close that gap with integrity.
                </strong>
              </p>
              <p className="text-white/40 leading-relaxed mb-8 text-sm">
                Sport is most powerful when everyone with real potential has
                access to the resources they need to compete and grow.
              </p>
              <button
                onClick={() => go("/impact")}
                className="group flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-bold transition-colors"
              >
                Explore our impact
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPACT + MISSION / VISION ── */}
      <section className="py-16 sm:py-20 bg-[#0f0f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4 text-center">
            Our Purpose
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5 text-center">
            What drives everything we do
          </h2>
          <p className="text-white/50 text-center text-base sm:text-lg mb-12 max-w-3xl mx-auto leading-relaxed">
            Pektus aims to create fair and transparent sponsorship opportunities
            for underserved and emerging athletes — connecting them with
            sponsors who invest in wellbeing, development, and community sport.
          </p>

          <div className="rounded-2xl overflow-hidden mb-10">
            <img
              src={RUN_IMG}
              alt="Athletes running"
              loading="lazy"
              className="w-full object-cover aspect-[21/7]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white/5 border border-indigo-500/20 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-indigo-400" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  Our Mission
                </h3>
              </div>
              <p className="text-white/70 leading-relaxed text-sm sm:text-base">
                To bridge the gap between underserved athletes and values-driven
                sponsors, enabling fair, transparent, and impactful partnerships
                across grassroots, women's, and underfunded sport.
              </p>
            </div>
            <div className="bg-white/5 border border-purple-500/20 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-purple-400" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400">
                  Our Vision
                </h3>
              </div>
              <p className="text-white/70 leading-relaxed text-sm sm:text-base">
                A world where sponsorship is driven by equity and impact — not
                just visibility — so talent from grassroots, women's, and
                underfunded sports can thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDER NOTE ── */}
      <section className="py-16 sm:py-20 bg-[#0a0a14]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 sm:p-10">
            <div className="flex items-center gap-3 mb-5">
              <Heart className="w-5 h-5 text-[#f5c518]" />
              <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest">
                Built by community
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
              Built by athletes, designers, and community builders
            </h2>
            <p className="text-white/60 leading-relaxed mb-4 text-sm sm:text-base">
              Pektus was founded by a Filipina athlete and UX professional
              currently based in the UK, shaped through years of community
              outreach and grounded in ethical design principles.
            </p>
            <p className="text-white/40 text-sm leading-relaxed">
              The platform was built with community feedback from athletes,
              coaches, and grassroots organisations across the UK, Philippines,
              and beyond — because the people closest to the problem should
              shape the solution.
            </p>
          </div>
        </div>
      </section>

      <SharedCTA />
    </div>
  )
}
