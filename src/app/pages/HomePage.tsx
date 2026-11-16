import image_1790e553e876f5899caeb7480f932cbd01335917 from "figma:asset/1790e553e876f5899caeb7480f932cbd01335917.png"
import imgHero from "@/imports/HomeRevamped-1/e2152d1defda194296f1ac4ca7012551cfb99eca.png"
import imgUkStartup from "@/imports/HomeRevamped-1/6a1cff7ca031631864eb654137e9aa224ef05bba.png"
import imgCeke from "@/imports/HomeRevamped-1/1b8943682b86bd3e2459ed9d7f13da60c466b36d.png"
import imgKnowledgeExchange from "@/imports/HomeRevamped-1/d0d5e2e50577f9b154bdadf23dde74e55bda39a5.png"
import imgLbu from "@/imports/HomeRevamped-1/e5858d009820c2b5bc762b5f3addf6eafd400f1c.png"
import imgBadgePapers from "@/imports/HomeRevamped-1/b87388c95218a4fe20fd9886ecfb498cac0dadf5.png"
import imgFemaleAthlete from "@/imports/HomeRevamped-1/2cf2ff85c5d69c794cf424cf0e163e75c655ebdf.png"
import imgAthletes from "@/imports/HomeRevamped-1/0775d11da46845b2f13909183fba6154210e7d2a.png"
import imgClubsTeams from "@/imports/HomeRevamped-1/78e4f31bb57bb814c7abb3334e5a1fa767279280.png"
import imgSponsorImpact from "@/imports/HomeRevamped-1/b669861c7407f9e0376f5de6ade95cac4f36e9fb.png"

import { useNavigate } from "react-router"
import { SharedCTA } from "../components/SharedCTA"
import { usePilotModal } from "../context/PilotModalContext"
import { IMPACT_AREAS, IMPACT_AREA_GRADIENTS } from "../utils/impactAreas"
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Heart,
  Building2,
  Globe,
  DollarSign,
  Lock,
  UserX,
  ChevronRight,
} from "lucide-react"

const AWARDS = [
  {
    img: imgUkStartup,
    name: "UK StartUp Awards",
    sub: "Finalist among 2,100 startups",
    rounded: "rounded-lg",
  },
  {
    img: imgCeke,
    name: "Social Enterprise Awards",
    sub: "3rd Place",
    rounded: "rounded-lg",
  },
  {
    img: imgKnowledgeExchange,
    name: "Pitch-Off Competition",
    sub: "Winner",
    rounded: "rounded-lg",
  },
  {
    img: imgLbu,
    name: "MBA Sustainability Research",
    sub: "Leeds Beckett University",
    rounded: "rounded-[28px]",
  },
  {
    img: imgBadgePapers,
    name: "4 Published Research Papers",
    sub: "On sports and social impact",
    rounded: "rounded-lg",
  },
]

const PROBLEMS = [
  {
    Icon: DollarSign,
    title: "Financial Barriers",
    sub: "Transport, fees, food, equipment and more.",
  },
  {
    Icon: Lock,
    title: "Limited Access",
    sub: "Few connections. Unequal visibility.",
  },
  {
    Icon: UserX,
    title: "Athletes Dropout",
    sub: "Talent leaves. Dreams cut short.",
  },
  {
    Icon: Users,
    title: "Communities Lose",
    sub: "Less participation and future leaders.",
  },
]

const ISP_FEATURES = [
  {
    title: "Fairer Access",
    sub: "Supporting overlooked athletes through transparent opportunities.",
  },
  {
    title: "Trusted Partnerships",
    sub: "Connecting organisations and athletes around shared values.",
  },
  {
    title: "Measurable Impact",
    sub: "Building toward consistent impact reporting through the Pektus Framework™.",
  },
  {
    title: "Community Outcomes",
    sub: "Creating lasting social value through sport.",
  },
]

export function HomePage() {
  const navigate = useNavigate()
  const { openPilotModal } = usePilotModal()

  return (
    <div className="min-h-screen bg-white">
      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <img
          src={imgHero}
          alt="Athletes"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(36,36,36,0.82)] via-[rgba(12,12,15,0.65)] to-[rgba(39,39,39,0.92)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-20 w-full">
          <div className="max-w-[660px]">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.07] border border-[#f5c518] mb-8">
              <span className="text-white/80 text-xs font-bold uppercase tracking-wide">
                🏆 Startup for Good Finalist • UK StartUp Awards
              </span>
            </div>

            <h1 className="text-[clamp(2.8rem,7vw,4.5rem)] font-extrabold text-white leading-none tracking-[-1.2px] mb-5 uppercase">
              Talent is everywhere,
              <br />
              <span className="text-[#f5c518]">Opportunity isn't.</span>
            </h1>

            <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl">
              Building the infrastructure for transparent, measurable and
              equitable sports sponsorship — starting in Leeds and designed to
              scale globally.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={() => openPilotModal()}
                className="group flex items-center justify-center gap-2 px-6 py-3.5 bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full font-bold text-[15px] shadow-[0_10px_20px_rgba(0,0,0,0.2)] transition-all hover:scale-105"
              >
                Help Shape the Future of Fairer Sponsorship
              </button>
              <button
                onClick={() => {
                  navigate("/impact")
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white/[0.07] hover:bg-white/15 border border-white/20 text-white rounded-full font-bold text-[15px] transition-all"
              >
                Read our Research
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                "Evidence-based",
                "Athlete-centred",
                "Sponsor-ready",
                "Transparent",
              ].map((tag) => (
                <div key={tag} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-[4px] bg-[#7c3aed] flex items-center justify-center shrink-0">
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                  <span className="text-[#d6d6eb] text-[14px]">{tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating card — desktop only */}
          <div className="hidden lg:block absolute right-12 xl:right-20 bottom-16 w-[320px] bg-[rgba(11,16,32,0.2)] backdrop-blur-[10px] border border-white/12 rounded-2xl p-5 shadow-[0_18px_36px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between mb-4">
              <p className="text-white font-extrabold text-[16px]">
                Launching in 2027
              </p>
              <button
                onClick={() => openPilotModal()}
                className="bg-[#7c3aed] text-white text-xs font-extrabold px-3 py-1.5 rounded-full"
              >
                Join the Pilot
              </button>
            </div>
            <p className="text-white/70 text-[13px] leading-relaxed mb-4">
              Partner with us to build a more transparent, measurable
              sponsorship model for athletes and communities.
            </p>
            <div className="flex flex-col gap-2.5 mb-4">
              {[
                "Athletes",
                "Clubs & Universities",
                "Businesses & Sponsors",
                "Community Partners",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7c3aed] shrink-0" />
                  <span className="text-white/80 text-[13px]">{item}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => openPilotModal()}
              className="flex items-center gap-2 text-[#7c3aed] font-bold text-[13px]"
            >
              Be a founding partner
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── AWARDS BAR ── */}
      <section className="bg-gradient-to-r from-[#e3e3fe] to-[#e6bb23] py-8">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[#7c3aed] text-[14px] font-bold uppercase tracking-[8px] mb-6">
            Research-backed. Industry-recognised.
          </p>
          <div className="overflow-x-auto -mx-4 px-4">
            <div className="flex items-center min-w-max divide-x divide-gray-200 bg-white rounded-2xl shadow-sm">
              {AWARDS.map(({ img, name, sub, rounded }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 px-5 py-4 shrink-0"
                >
                  <div
                    className={`overflow-hidden ${rounded} shrink-0 w-14 h-14`}
                  >
                    <img
                      src={img}
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[#111827] font-bold text-[13px] leading-snug">
                      {name}
                    </p>
                    <p className="text-[#6b7280] text-[12px] mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BUILDING THE FUTURE OF IMPACT SPONSORSHIP ── */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-block bg-[#e0e7ff] rounded-full px-3 py-1 text-[#432dd7] text-[12px] font-bold uppercase tracking-[0.6px] mb-6">
                So we're building a better way.
              </div>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold text-[#101828] leading-tight tracking-[0.35px] mb-4">
                Building the Future of Impact Sponsorship
              </h2>
              <p className="text-[#6a7282] text-[18px] leading-relaxed mb-4">
                Pektus is developing the infrastructure for impact sponsorship:
                connecting emerging athletes with organisations through
                transparent funding, measurable outcomes, and trusted
                partnerships.
              </p>
              <p className="text-[#6a7282] text-base leading-relaxed mb-8">
                Traditional sponsorship rewards visibility. Pektus is building a
                research-led alternative that helps organisations invest in
                overlooked talent while creating measurable value for athletes
                and communities.
              </p>
              <div className="grid sm:grid-cols-2 gap-y-5 gap-x-8 mb-8">
                {ISP_FEATURES.map(({ title, sub }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="mt-1 shrink-0">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M4 10l4 4 8-8"
                          stroke="#00C950"
                          strokeWidth="1.67"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[#101828] font-semibold text-[14px]">
                        {title}
                      </p>
                      <p className="text-[#6a7282] text-[12px] mt-0.5 leading-relaxed">
                        {sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => openPilotModal()}
                className="text-[#4f39f6] font-bold text-[16px] hover:underline"
              >
                Help Shape the Future of Fairer Sponsorship →
              </button>
            </div>

            {/* Right: Photo + overlay */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] aspect-[4/3]">
                <img
                  src={imgFemaleAthlete}
                  alt="Female athlete in action"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Overlay badge */}
              <div className="absolute bottom-6 right-0 translate-x-4 bg-white rounded-2xl shadow-[0_20px_25px_rgba(0,0,0,0.1)] px-5 py-4 max-w-[220px] border border-gray-100">
                <p className="text-[#101828] font-bold text-[14px] leading-snug">
                  Built with athletes.
                  <br />
                  Guided by research.
                  <br />
                  Measured through impact.
                </p>
              </div>
              {/* Quote */}
              <div className="mt-6 pl-4 border-l-2 border-[#615fff]">
                <p className="text-[#522edd] font-semibold italic text-[16px] leading-relaxed">
                  More than a platform. Pektus is building the infrastructure
                  for transparent, impact-driven sponsorship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="py-20 sm:py-28 bg-[#0f0f1e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4">
              The Problem
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Potential is lost. Opportunities are uneven.
            </h2>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-semibold uppercase tracking-widest">
              This is a structural access failure — not a talent shortage.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0">
            {PROBLEMS.map(({ Icon, title, sub }, i) => (
              <div key={title} className="flex items-center gap-3 sm:gap-0">
                <div className="flex flex-col items-center gap-4 w-[200px] sm:w-[210px] px-6 py-7 rounded-bl-[50px] rounded-tr-[50px] border border-[#2d2d4e] text-center">
                  <div className="w-14 h-14 rounded-[28px] bg-[#312c85] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#f5c518]" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-[16px] mb-1">
                      {title}
                    </p>
                    <p className="text-white/50 text-[13px] leading-snug">
                      {sub}
                    </p>
                  </div>
                </div>
                {i < PROBLEMS.length - 1 && (
                  <ChevronRight className="w-6 h-6 text-[#7c86ff] shrink-0 hidden sm:block mx-1" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-purple-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
              Who Pektus Is For
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              A simple, ethical process designed to support athletes and
              responsible sponsors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Athletes */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col">
              <div className="relative h-52 overflow-hidden shrink-0">
                <img
                  src={imgAthletes}
                  alt="Athletes"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/70 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  For Athletes
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  Apply to access ethical sponsorship opportunities designed for
                  emerging and underserved talent.
                </p>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {[
                    "No follower count requirements",
                    "Direct connection with sponsors",
                    "Share your community work",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openPilotModal("Athlete")}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold text-sm transition-colors mt-auto"
                >
                  Join the Pilot
                </button>
              </div>
            </div>

            {/* Sponsors */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col">
              <div className="relative h-52 overflow-hidden shrink-0">
                <img
                  src={imgSponsorImpact}
                  alt="Sponsor impact"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  For Sponsors
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  Partner with athletes who reflect your values and deliver real
                  social impact.
                </p>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {[
                    "Values-based matching",
                    "Transparent impact tracking",
                    "Support grassroots talent",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openPilotModal("Sponsor / Business")}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-semibold text-sm transition-all mt-auto"
                >
                  Join the Pilot
                </button>
              </div>
            </div>

            {/* Clubs / Teams */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col">
              <div className="relative h-52 overflow-hidden shrink-0">
                <img
                  src={imgClubsTeams}
                  alt="Clubs and teams"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  For Clubs / Teams
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  Register your team to support athletes and unlock ethical
                  sponsorship pathways.
                </p>
                <ul className="space-y-2.5 mb-7 flex-1">
                  {[
                    "Register your full squad",
                    "Collective sponsorship opportunities",
                    "Build sustainable funding",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openPilotModal("Club / Team")}
                  className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold text-sm transition-colors mt-auto"
                >
                  Join the Pilot
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT PEKTUS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1496224027003-38fc92be458c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
                alt="Female athlete in action"
                className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3] object-top"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl px-6 py-4 border border-gray-100">
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">
                  Platform focus
                </p>
                <p className="text-sm font-bold text-gray-900">
                  Fairness · Gender Equity · Transparency
                </p>
              </div>
            </div>

            <div>
              <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-5">
                About Pektus
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 leading-tight">
                The Impact Sponsorship Platform for Underserved &amp; Emerging
                Athletes
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Pektus bridges the gap between emerging athletes and
                values-driven brands — with an unwavering focus on{" "}
                <span className="font-bold text-gray-900">
                  fairness, gender equity, and transparency
                </span>
                .
              </p>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Talent is everywhere — but sponsorship is concentrated in the
                most visible sports. We exist to create fair, transparent
                opportunities for grassroots and underserved athletes.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  {
                    title: "Ethical sponsorship matching",
                    sub: "Values-aligned partnerships",
                  },
                  {
                    title: "Transparent funding progress",
                    sub: "Clear impact tracking",
                  },
                  {
                    title: "Focus on grassroots sport",
                    sub: "Supporting underserved talent",
                  },
                  {
                    title: "Measurable community impact",
                    sub: "Real-world results",
                  },
                ].map(({ title, sub }) => (
                  <div key={title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  navigate("/about")
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
                className="group flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
              >
                Learn more →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR IMPACT ── */}
      <section className="py-24 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Our Impact &amp; Commitment
            </h2>
            <p className="text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
              Dedicated to empowering marginalised athletes, levelling the
              playing field, and making sponsorship opportunities transparent.
            </p>
            <p className="text-white/40 text-sm mt-3 italic">
              Impact metrics will be published as the platform scales.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
            {IMPACT_AREAS.map((area) => (
              <div
                key={area}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 hover:scale-105 transition-all group"
              >
                <div
                  className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${IMPACT_AREA_GRADIENTS[area]} flex items-center justify-center`}
                >
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/90 font-semibold text-xs leading-tight">
                  {area}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden">
            <img
              src={image_1790e553e876f5899caeb7480f932cbd01335917}
              alt="UN Sustainable Development Goals"
              className="w-full object-contain opacity-80"
            />
          </div>
          <p className="text-center text-white/40 text-xs mt-4">
            Aligned with the UN Sustainable Development Goals
          </p>

          <div className="flex justify-center mt-10">
            <button
              onClick={() => {
                navigate("/impact")
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="group flex items-center gap-2 px-7 py-3 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white font-semibold text-sm rounded-full backdrop-blur-sm transition-all"
            >
              Learn more about our impact
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <SharedCTA />
    </div>
  )
}
