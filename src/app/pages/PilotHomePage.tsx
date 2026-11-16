import image_team_celebrating_win_silver_cup from "@/imports/team-celebrating-win-silver-cup.jpg"
import { useState } from "react"
import { SharedCTA } from "../components/SharedCTA"
import { useSEO, preloadImage } from "../utils/seo"
import svgPaths from "@/imports/HomeRevamped-2/svg-ezapimc8qa"
import imgHero from "@/imports/HomeRevamped-2/e2152d1defda194296f1ac4ca7012551cfb99eca.png"
import imgImagePektus from "@/imports/HomeRevamped-2/bdd44c8a8f8812e19c5ddb6bcb1f819a63d6ec3c.png"
import imgUkStartup from "@/imports/HomeRevamped-2/6a1cff7ca031631864eb654137e9aa224ef05bba.png"
import imgCeke from "@/imports/HomeRevamped-2/1b8943682b86bd3e2459ed9d7f13da60c466b36d.png"
import imgKnowledgeExchange from "@/imports/HomeRevamped-2/d0d5e2e50577f9b154bdadf23dde74e55bda39a5.png"
import imgLbu from "@/imports/HomeRevamped-2/e5858d009820c2b5bc762b5f3addf6eafd400f1c.png"
import imgBadgePapers from "@/imports/HomeRevamped-2/b87388c95218a4fe20fd9886ecfb498cac0dadf5.png"
import imgFemaleAthlete from "@/imports/HomeRevamped-2/2cf2ff85c5d69c794cf424cf0e163e75c655ebdf.png"
import imgOurSolution from "@/imports/HomeRevamped-2/d1e5f1a371e482e0129b47ed5e465ba957397361.png"
import imgDottedCircle from "@/imports/HomeRevamped-2/9c813a4a588da8820ff6caac30e863521df0a367.png"
import imgCenterNode from "@/imports/HomeRevamped-2/ce490dff9d660d1abdc9a913b4059fdde68c6cf2.png"
import imgSdg from "@/imports/HomeRevamped-2/19c9f6835eb0a7ede50779a6de3395636e1bd83e.png"
import imgImageAthletes from "@/imports/HomeRevamped-2/0775d11da46845b2f13909183fba6154210e7d2a.png"
import imgImageClubsTeams from "@/imports/HomeRevamped-2/78e4f31bb57bb814c7abb3334e5a1fa767279280.png"
import imgImageSponsor from "@/imports/HomeRevamped-2/b669861c7407f9e0376f5de6ade95cac4f36e9fb.png"
import imgImageOrg from "@/imports/HomeRevamped-2/cf0b99a94beaff1746939acbc8c91a3f4c046f76.png"
import imgImageSports from "@/imports/HomeRevamped-2/9c000acdceac1e0158f2941fa7bccc0c37291043.png"
import imgImageCommunity from "@/imports/HomeRevamped-2/37e93f75e554587003495954eeb4ae33955bd720.png"

import { usePilotModal } from "../context/PilotModalContext"

// ─── CHECK ICON (green) ──────────────────────────────────────────────────────
function GreenCheck() {
  return (
    <svg className="shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
      <g clipPath="url(#gcheck)">
        <path
          d={svgPaths.p14d24500}
          stroke="#00C950"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.66667"
        />
        <path
          d={svgPaths.p3e012060}
          stroke="#00C950"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.66667"
        />
      </g>
      <defs>
        <clipPath id="gcheck">
          <rect fill="white" height="20" width="20" />
        </clipPath>
      </defs>
    </svg>
  )
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function HeroSection({ onPilot }: { onPilot: () => void }) {
  return (
    <section className="relative min-h-[90vh] md:h-[857px] flex flex-col justify-end overflow-hidden">
      <img
        src={imgHero}
        alt=""
        fetchpriority="high"
        decoding="sync"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(56,56,56,0.8)] via-[rgba(12,12,15,0.6)] to-[rgba(39,39,39,0.9)]" />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-16 pt-24">
        <div className="max-w-[712px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[rgba(255,255,255,0.07)] border border-[#f5c518] mb-5">
            <p className="font-bold text-[12px] text-[rgba(255,255,255,0.8)] uppercase tracking-wide">
              🏆 Startup for Good Finalist
              <span className="hidden sm:inline"> • </span>
              <br className="sm:hidden" />
              UK StartUp Awards
            </p>
          </div>
          {/* Headline */}
          <h1 className="font-extrabold text-white tracking-[-1.2px] leading-[1.05] text-[clamp(2.5rem,7vw,4.375rem)] uppercase mb-5">
            TALENT IS EVERYWHERE,{" "}
            <span className="text-[#f5c518]">OPPORTUNITY ISN'T.</span>
          </h1>
          {/* Subheadline */}
          <p className="font-normal leading-[1.5] text-[rgba(255,255,255,0.7)] text-[clamp(1rem,2.5vw,1.25rem)] mb-6 max-w-[640px]">
            Building the infrastructure for transparent, measurable and
            equitable sports sponsorship—starting in Leeds and designed to scale
            globally.
          </p>
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              onClick={onPilot}
              className="flex items-center justify-center h-12 px-5 rounded-full bg-[#7c3aed] text-white font-bold text-[14px] shadow-[0px_10px_10px_rgba(0,0,0,0.15)] hover:bg-[#6d28d9] transition-colors whitespace-nowrap"
            >
              Help Shape the Future of Fairer Sponsorship
            </button>
            <a
              href="https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Agarpao%2C%20Juvy%20Lalaine%22&l=list&p=1&s=10&sort=bestmatch"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-12 px-5 rounded-full bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.2)] text-white font-bold text-[14px] hover:bg-[rgba(255,255,255,0.12)] transition-colors"
            >
              Read our Research
            </a>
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
                <div className="w-5 h-5 rounded-[6px] bg-[#7c3aed] flex items-center justify-center shrink-0">
                  <svg className="size-3" fill="none" viewBox="0 0 12 12">
                    <path
                      d="M10 3L4.5 8.5L2 6"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>
                <span className="text-[#d6d6eb] text-[14px]">{tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating card — desktop only */}
        <div className="hidden lg:flex flex-col gap-[14px] absolute bottom-[70px] right-[70px] w-[360px] bg-[rgba(11,16,32,0.2)] backdrop-blur-[9px] border border-[rgba(255,255,255,0.12)] rounded-[16px] p-5 shadow-[0px_18px_36px_0px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between">
            <p className="font-extrabold text-white text-[16px]">
              Launching in 2027
            </p>
            <button
              onClick={onPilot}
              className="bg-[#7c3aed] text-white font-extrabold text-[12px] px-[10px] py-[6px] rounded-full"
            >
              Join the Pilot
            </button>
          </div>
          <p className="font-normal text-[rgba(255,255,255,0.7)] text-[13px] leading-[1.5]">
            Partner with us to build a more transparent, measurable sponsorship
            model for athletes and communities.
          </p>
          <div className="flex flex-col gap-[10px]">
            {[
              "Athletes",
              "Clubs & Universities",
              "Businesses & Sponsors",
              "Community Partners",
            ].map((item) => (
              <div key={item} className="flex items-center gap-[10px]">
                <div className="bg-[#7c3aed] rounded-[3px] size-[6px] shrink-0" />
                <p className="text-[rgba(255,255,255,0.8)] text-[13px]">
                  {item}
                </p>
              </div>
            ))}
          </div>
          <button
            onClick={onPilot}
            className="flex items-center gap-2 text-[#F5C518] font-bold text-[13px]"
          >
            Be a founding contributor
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path
                d={svgPaths.p3bfa7a00}
                stroke="#F5C518"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── TRUSTED & RECOGNISED ────────────────────────────────────────────────────
const AWARDS = [
  {
    img: imgUkStartup,
    name: "UK StartUp Awards",
    sub: "Finalist among 2,100 startups",
    rounded: "rounded-[6px]",
  },
  {
    img: imgCeke,
    name: "Social Enterprise Awards",
    sub: "3rd Place",
    rounded: "rounded-[6px]",
  },
  {
    img: imgKnowledgeExchange,
    name: "Pitch-Off Competition",
    sub: "Winner",
    rounded: "rounded-[6px]",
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
    rounded: "rounded-[8px]",
  },
]

function TrustedSection() {
  return (
    <section className="bg-gradient-to-r from-[#e3e3fe] to-[#e6bb23] w-full">
      <div className="flex items-center flex-col items-center gap-4 px-5 sm:px-10 py-8">
        <p className="font-bold text-[#4f39f6] text-[11px] text-center tracking-[6px] uppercase shrink-0">
          Research-backed. Industry-recognised.
        </p>
        <div
          className="flex justify-center overflow-x-auto w-full"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="flex items-center min-w-max">
            {AWARDS.map(({ img, name, sub, rounded }, i) => (
              <div key={name} className="flex items-center">
                <div className="flex items-center gap-3 px-5 sm:px-6 py-2">
                  <div
                    className={`overflow-hidden ${rounded} shrink-0 size-[44px] p-0.5`}
                  >
                    <img
                      src={img}
                      alt={name}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <p className="font-bold text-[#1a1340] text-[13px] leading-[1.35]">
                      {name}
                    </p>
                    <p className="font-medium text-[#4f39f6] text-[11px]">
                      {sub}
                    </p>
                  </div>
                </div>
                {i < AWARDS.length - 1 && (
                  <div className="w-px h-10 bg-black/15 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── ISP SECTION ─────────────────────────────────────────────────────────────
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

function IspSection({ onPilot }: { onPilot: () => void }) {
  return (
    <section className="bg-white w-full py-20 sm:py-24 rounded-[0px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left text */}
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center bg-[#e0e7ff] px-[15px] py-[3px] rounded-full mb-4">
              <p className="font-bold text-[#432dd7] text-[12px] tracking-[0.6px] uppercase">
                So we're building a better way.
              </p>
            </div>
            <h2 className="font-extrabold text-[#101828] text-[clamp(1.75rem,4vw,3rem)] leading-[1.25] tracking-[0.35px] mb-4">
              Building the Future of Impact Sponsorship
            </h2>
            <p className="font-normal text-black text-[18px] leading-[1.625] tracking-[-0.44px] mb-4">
              Pektus is developing the infrastructure for impact sponsorship:
              connecting emerging athletes with organisations through
              transparent funding, measurable outcomes, and trusted
              partnerships.
            </p>
            <p className="font-normal text-[#6a7282] text-[16px] leading-[26px] tracking-[-0.31px] mb-6">
              Traditional sponsorship rewards visibility. Pektus is building a
              research-led alternative that helps organisations invest in
              overlooked talent while creating measurable value for athletes and
              communities.
            </p>
            {/* Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-6">
              {ISP_FEATURES.map(({ title, sub }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="mt-[2px]">
                    <GreenCheck />
                  </div>
                  <div>
                    <p className="font-semibold text-[#101828] text-[14px] leading-[20px] tracking-[-0.15px]">
                      {title}
                    </p>
                    <p className="font-normal text-[#6a7282] text-[12px] leading-[16px] mt-[2px]">
                      {sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={onPilot}
              className="font-bold text-[#4f39f6] text-[16px] leading-[24px] tracking-[-0.31px] hover:underline"
            >
              Help Shape the Future of Fairer Sponsorship →
            </button>
          </div>

          {/* Right: Photo + overlays */}
          <div className="flex-1 min-w-0 w-full">
            <div className="relative pb-8">
              <div className="rounded-[24px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] aspect-[4/3] w-full">
                <img
                  src={image_team_celebrating_win_silver_cup}
                  alt="Female athlete in action"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-[0px]"
                />
              </div>
              {/* Overlay badge */}
              <div className="absolute bottom-0 right-4 lg:right-0 lg:translate-x-4 bg-white rounded-[16px] shadow-[0px_20px_12.5px_rgba(0,0,0,0.1)] border border-[#f3f4f6] px-5 py-4 max-w-[220px] sm:max-w-[260px]">
                <p className="font-bold text-[#101828] text-[13px] sm:text-[14px] leading-[20px] tracking-[-0.15px]">
                  Built with athletes.
                  <br />
                  Guided by research.
                  <br />
                  Measured through impact.
                </p>
              </div>
            </div>
            {/* Quote */}
            <div className="mt-10 border-l-2 border-[#615fff] pl-[18px]">
              <p
                className="font-semibold italic text-[#522edd] text-[16px] leading-[20px] tracking-[-0.15px]"
                style={{ fontVariationSettings: '"slnt" -14' }}
              >
                More than a platform. Pektus is building the infrastructure for
                transparent, impact-driven sponsorship.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── THE PROBLEM ─────────────────────────────────────────────────────────────
const PROBLEMS = [
  {
    icon: (
      <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
        <path
          d={svgPaths.p1a89cc00}
          stroke="#F5C518"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
    ),
    title: "Financial Barriers",
    sub: "Transport, fees, food, equipment and more.",
  },
  {
    icon: (
      <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
        <path
          d={svgPaths.p11ea5e80}
          stroke="#F5C518"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
    ),
    title: "Limited Access",
    sub: "Few connections.\nUnequal visibility.",
  },
  {
    icon: (
      <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
        <path
          d={svgPaths.p28edcd00}
          stroke="#F5C518"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
    ),
    title: "Athletes Dropout",
    sub: "Talent leaves.\nDreams cut short.",
  },
  {
    icon: (
      <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
        <path
          d={svgPaths.pa7b9c80}
          stroke="#F5C518"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
    ),
    title: "Communities Lose",
    sub: "Less participation and future leaders.",
  },
]

function TheProblemSection() {
  return (
    <section
      className="w-full py-20"
      style={{
        background:
          "linear-gradient(108.528deg, rgba(167,161,255,0.2) 0%, rgba(11,10,31,0.2) 104.57%)",
        backgroundColor: "#0a0a14",
      }}
    >
      <div className="flex flex-col items-center px-5 sm:px-8 gap-[13px]">
        <p className="font-bold text-[#f5c518] text-[12px] tracking-[1.2px] uppercase">
          THE PROBLEM
        </p>
        <div className="text-center font-extrabold text-[clamp(1.75rem,5vw,2.5rem)] tracking-[1.4px] uppercase">
          <p className="text-white leading-[48px] mb-0">Potential is lost. </p>
          <p className="text-[#7c3aed] leading-[48px]">
            Opportunities are uneven.
          </p>
        </div>

        {/* Flow cards */}
        <div className="w-full mt-2 grid grid-cols-2 md:flex md:items-center md:justify-center gap-3 md:gap-[6px] px-0 md:px-4">
          {PROBLEMS.map((p, i) => (
            <div key={p.title} className="flex md:items-center gap-[6px]">
              <div className="flex flex-col items-center gap-4 w-full md:w-[230px] px-4 md:px-6 py-6 md:py-7 rounded-bl-[32px] rounded-tr-[32px] md:rounded-bl-[50px] md:rounded-tr-[50px] border border-[#2d2d4e] text-center">
                <div className="bg-[#312c85] rounded-[28px] size-[48px] md:size-[56px] flex items-center justify-center shrink-0">
                  {p.icon}
                </div>
                <div>
                  <p className="font-bold text-white text-[14px] md:text-[16px] leading-[22px] mb-2">
                    {p.title}
                  </p>
                  <p className="font-normal text-[rgba(255,255,255,0.5)] text-[12px] md:text-[13px] leading-[18px] whitespace-pre-line">
                    {p.sub}
                  </p>
                </div>
              </div>
              {i < PROBLEMS.length - 1 && (
                <svg
                  className="hidden md:block size-[24px] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="#7C86FF"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Quote banner */}
        <div className="bg-[#1e1b4b] rounded-[24px] sm:rounded-[100px] px-6 sm:px-7 py-5 flex items-center gap-[14px] sm:gap-[18px] mt-2 max-w-full">
          <svg className="size-[20px] shrink-0" fill="none" viewBox="0 0 20 20">
            <g clipPath="url(#ac)">
              <path
                d={svgPaths.p2d6ce00}
                stroke="#7C86FF"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </g>
            <defs>
              <clipPath id="ac">
                <rect fill="white" height="20" width="20" />
              </clipPath>
            </defs>
          </svg>
          <p className="font-semibold italic text-[#a3b3ff] text-[16px] leading-[24px] text-center">
            This is not a talent and funding shortage. It's a structural access
            failure.
          </p>
        </div>
      </div>
    </section>
  )
}

// ─── OUR SOLUTION ────────────────────────────────────────────────────────────
const TRUST_LOOP_STEPS = [
  {
    n: "1",
    label: "Verify",
    color: "#7c3aed",
    desc: "Athletes' needs are verified via trusted partners like clubs, schools or community organizations",
  },
  {
    n: "2",
    label: "Fund",
    color: "#22c55e",
    desc: "Sponsors support specific, practical needs like transport, food, and equipment",
  },
  {
    n: "3",
    label: "Track",
    color: "#0ea5e9",
    desc: "Funds flow transparently with simple reporting on where support goes",
  },
  {
    n: "4",
    label: "Learn",
    color: "#64748b",
    desc: "Insights are used to improve future decisions, building trust over time",
  },
]

function TrustLoopDiagram() {
  const cx = 100,
    cy = 100,
    r = 58
  const sw = 5 // stroke width — kept thin so arrowhead is visibly wider
  const steps = [
    { label: "Verify", color: "#7c3aed", angle: -90 },
    { label: "Fund", color: "#22c55e", angle: 0 },
    { label: "Track", color: "#0ea5e9", angle: 90 },
    { label: "Learn", color: "#64748b", angle: 180 },
  ]
  const GAP = 10 // degrees gap between arc end and next arc start
  const ARC_SPAN = 90 - GAP // each arc covers ~80° leaving room for arrowhead

  // Build arcs + arrowheads
  const arcs = steps.map(({ color, angle }) => {
    const startDeg = angle + GAP / 2
    const arcEndDeg = angle + ARC_SPAN // arc stroke ends here
    const tipDeg = angle + 90 - GAP / 2 // arrowhead tip a bit further

    const toRad = (d: number) => (d * Math.PI) / 180

    const x1 = cx + r * Math.cos(toRad(startDeg))
    const y1 = cy + r * Math.sin(toRad(startDeg))
    const x2 = cx + r * Math.cos(toRad(arcEndDeg))
    const y2 = cy + r * Math.sin(toRad(arcEndDeg))

    // Tip of arrowhead — slightly past arc end on the circle
    const tipRad = toRad(tipDeg)
    const tx = cx + r * Math.cos(tipRad)
    const ty = cy + r * Math.sin(tipRad)

    // Clockwise tangent at tip: (-sin θ, cos θ)
    const tang = { x: -Math.sin(tipRad), y: Math.cos(tipRad) }
    // Radial (outward) at tip: (cos θ, sin θ) — perpendicular to tangent
    const perp = { x: Math.cos(tipRad), y: Math.sin(tipRad) }

    const arrowLen = 12
    const arrowHalf = 9

    // Triangle: tip → two base corners
    const b1x = tx - tang.x * arrowLen + perp.x * arrowHalf
    const b1y = ty - tang.y * arrowLen + perp.y * arrowHalf
    const b2x = tx - tang.x * arrowLen - perp.x * arrowHalf
    const b2y = ty - tang.y * arrowLen - perp.y * arrowHalf

    return {
      color,
      x1,
      y1,
      x2,
      y2,
      tx,
      ty,
      b1x,
      b1y,
      b2x,
      b2y,
      labelRad: toRad(angle + 45),
    }
  })

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      aria-label="Trust Loop diagram"
    >
      {arcs.map(
        (
          { color, x1, y1, x2, y2, tx, ty, b1x, b1y, b2x, b2y, labelRad },
          i,
        ) => (
          <g key={i}>
            {/* Arc stroke */}
            <path
              d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke={color}
              strokeWidth={sw}
              strokeLinecap="round"
            />
            {/* Arrowhead triangle */}
            <polygon
              points={`${tx},${ty} ${b1x},${b1y} ${b2x},${b2y}`}
              fill={color}
            />
            {/* Label */}
            <text
              x={cx + (r + 22) * Math.cos(labelRad)}
              y={cy + (r + 22) * Math.sin(labelRad)}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="9"
              fontWeight="700"
              fill={color}
            >
              {steps[i].label}
            </text>
          </g>
        ),
      )}

      {/* Centre circle */}
      <circle
        cx={cx}
        cy={cy}
        r="41"
        fill="#f0fdf4"
        stroke="#bbf7d0"
        strokeWidth="1.5"
      />
      <foreignObject x="59" y="59" width="82" height="82">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            padding: "0 6px",
          }}
        >
          <span
            style={{
              fontSize: "6.5px",
              textAlign: "center",
              color: "#166534",
              fontWeight: 600,
              lineHeight: 1.45,
              display: "block",
            }}
          >
            Trust built through transparency, verification, and outcomes
          </span>
        </div>
      </foreignObject>
    </svg>
  )
}

function OurSolutionSection({ onPilot }: { onPilot: () => void }) {
  return (
    <section className="bg-[#fdfffd] w-full py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        {/* Left: text */}
        <div className="flex flex-col gap-4 lg:max-w-[420px] shrink-0">
          <p className="font-bold text-[#7c3aed] text-[12px] tracking-[1.2px] uppercase">
            OUR SOLUTION
          </p>
          <div className="font-extrabold text-[#0f0f1e] text-[clamp(2rem,4vw,2.75rem)] leading-[1.2] tracking-[0.3px]">
            <p>A new model for</p>
            <p>fair sponsorship.</p>
            <p>
              Built on <span className="text-[#522edd]">trust</span>,
            </p>
            <p>
              driven by <span className="text-[#522fdb]">impact</span>.
            </p>
          </div>
          <div className="border-l-2 border-[#615fff] pl-4 mt-1">
            <p className="font-semibold italic text-[#522edd] text-[13px] leading-[1.6]">
              Pektus connects athletes, communities and organizations through
              verified needs, shared values and measurable impact.
            </p>
          </div>
        </div>

        {/* Right: Trust Loop card */}
        <div className="w-full border border-[#a7f3d0] rounded-2xl p-6 sm:p-8 bg-white shadow-sm">
          <h3 className="font-bold text-[#0f0f1e] text-lg sm:text-xl mb-5">
            How Pektus Works:{" "}
            <span className="text-[#7c3aed]">The Trust Loop</span>
          </h3>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-4 items-start">
            {/* Steps */}
            <ol className="flex flex-col gap-3 flex-1 min-w-0">
              {TRUST_LOOP_STEPS.map(({ n, label, color, desc }) => (
                <li key={n} className="flex gap-3 items-start">
                  <span
                    className="shrink-0 font-bold text-sm"
                    style={{ color }}
                  >
                    {n}.
                  </span>
                  <p className="text-[#374151] text-sm leading-relaxed">
                    <span className="font-bold" style={{ color }}>
                      {label}:
                    </span>{" "}
                    {desc}
                  </p>
                </li>
              ))}
              <li className="pt-2 border-t border-gray-100 mt-1">
                <p className="text-[#374151] text-sm leading-relaxed">
                  A closed-loop model that prioritizes <strong>trust</strong>,{" "}
                  <strong>accountability</strong>, and{" "}
                  <strong>long-term impact</strong>.
                </p>
              </li>
            </ol>
            {/* Diagram */}
            <div className="w-full sm:w-[200px] shrink-0 aspect-square">
              <TrustLoopDiagram />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── GET INVOLVED ────────────────────────────────────────────────────────────
const ROLE_CARDS = [
  {
    img: imgImageAthletes,
    gradient: "from-[rgba(79,57,246,0.65)]",
    accentColor: "#4f39f6",
    badgeSvg: svgPaths.p8b16d00,
    title: "Athletes",
    headline: "Turn your potential into opportunity.",
    body: "Create your athlete profile and connect with organisations that invest in talent, purpose and community impact.",
    btnLabel: "Join the Pilot →",
    btnBg: "bg-[#4f39f6]",
    stakeholder: "Athlete",
  },
  {
    img: imgImageClubsTeams,
    gradient: "from-[rgba(224,90,58,0.65)]",
    accentColor: "#e05a3a",
    badgeSvg: svgPaths.pd0a8300,
    title: "Clubs / Teams",
    headline: "Help more athletes stay in sport.",
    body: "Partner with Pektus to unlock funding opportunities, showcase your impact and support the next generation of athletes.",
    btnLabel: "Partner with Pektus →",
    btnBg: "bg-[#e05a3a]",
    stakeholder: "Club / Team",
  },
  {
    img: imgImageSponsor,
    gradient: "from-[rgba(200,149,10,0.65)]",
    accentColor: "#c8950a",
    badgeSvg: svgPaths.p20a89300,
    title: "Sponsor / Business",
    headline: "Support talent. Measure real impact.",
    body: "Fund verified athlete needs while receiving transparent reporting aligned with your CSR, ESG and community goals.",
    btnLabel: "Become a Founding Partner →",
    btnBg: "bg-[#c8950a]",
    stakeholder: "Sponsor / Business",
  },
  {
    img: imgImageOrg,
    gradient: "from-[rgba(93,170,74,0.65)]",
    accentColor: "#5daa4a",
    badgeSvg: svgPaths.p7cc700,
    title: "Organisation / Foundation",
    headline: "Multiply the impact of your programmes.",
    body: "Collaborate on research, funding and community initiatives that create measurable opportunities through sport.",
    btnLabel: "Explore Partnership →",
    btnBg: "bg-[#5daa4a]",
    stakeholder: "Organisation / Foundation",
  },
  {
    img: imgImageSports,
    gradient: "from-[rgba(37,99,235,0.65)]",
    accentColor: "#2563eb",
    badgeSvg: svgPaths.p1e94e00,
    title: "Sports Professionals",
    headline: "Help shape the next generation.",
    body: "Refer athletes, share your expertise and strengthen the sporting ecosystem through trusted collaboration.",
    btnLabel: "Join the Network →",
    btnBg: "bg-[#2563eb]",
    stakeholder: "Sports Professional",
  },
  {
    img: imgImageCommunity,
    gradient: "from-[rgba(42,172,170,0.65)]",
    accentColor: "#2aacaa",
    badgeSvg: svgPaths.p3b82f280,
    title: "Community & Supporters",
    headline: "Every act of support changes a journey.",
    body: "Volunteer, mentor or champion talented athletes and help unlock opportunities where they're needed most.",
    btnLabel: "Join the Movement →",
    btnBg: "bg-[#2aacaa]",
    stakeholder: "Community & Supporters",
  },
]

function GetInvolvedSection({
  onPilot,
}: {
  onPilot: (stakeholder?: string) => void
}) {
  return (
    <section className="bg-[#d6ebff] w-full py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-3">
          <p className="font-bold text-[#7c3aed] text-[12px] sm:text-[14px] tracking-[2px] uppercase">
            GET INVOLVED
          </p>
          <h2 className="font-extrabold text-[#101828] text-[clamp(1.75rem,4vw,3rem)] tracking-[0.35px] mt-3">
            Find your place in Pektus.
          </h2>
        </div>
        <div className="text-center mb-10 sm:mb-12">
          <p className="font-semibold text-[#7c3aed] text-[clamp(0.9rem,2vw,1.2rem)] leading-[1.6] tracking-[-0.45px] max-w-[680px] mx-auto">
            Whether you're chasing your sporting dreams, supporting athletes or
            investing in community impact, there's a role for you in building a
            fairer future for sport.
          </p>
        </div>
        {/* Role cards — 1 col on mobile, 2 on sm, 3 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {ROLE_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-[0px_8px_24px_rgba(0,0,0,0.08)] border border-[#f3f4f6] flex flex-col"
            >
              <div className="relative h-[180px] sm:h-[208px] shrink-0">
                <img
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${card.gradient} to-transparent`}
                />
                <div className="absolute bottom-4 left-4 bg-white rounded-[20px] size-[38px] sm:size-[40px] flex items-center justify-center shadow-[0px_2px_3px_rgba(0,0,0,0.15)]">
                  <svg
                    className="size-[18px] sm:size-[20px]"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path d={card.badgeSvg} fill={card.accentColor} />
                  </svg>
                </div>
              </div>
              <div className="p-5 sm:p-7 flex flex-col flex-1">
                <p
                  className="font-bold text-[18px] sm:text-[20px] leading-[1.3] tracking-[-0.45px] mb-1"
                  style={{ color: card.accentColor }}
                >
                  {card.title}
                </p>
                <p className="font-semibold text-[#475467] text-[13px] sm:text-[14px] mb-2 sm:mb-3">
                  {card.headline}
                </p>
                <p className="font-normal text-[#6a7282] text-[13px] sm:text-[14px] leading-[1.6] tracking-[-0.15px] mb-4 sm:mb-5 flex-1">
                  {card.body}
                </p>
                <button
                  onClick={() => onPilot(card.stakeholder)}
                  className={`w-full py-3 ${card.btnBg} rounded-full text-white font-semibold text-[13px] sm:text-[14px] leading-[20px] tracking-[-0.15px] hover:opacity-90 transition-opacity`}
                >
                  {card.btnLabel}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── HOW PEKTUS WORKS (6-step) ───────────────────────────────────────────────
const STEPS = [
  {
    n: "1",
    title: "Create an Impact Profile",
    desc: "Athletes and clubs share their story, needs, values and goals.",
  },
  {
    n: "2",
    title: "Verify Needs & Activities",
    desc: "We verify eligibility and ensure support goes where it's needed most.",
  },
  {
    n: "3",
    title: "Match Through Impact Areas",
    desc: "Sponsors are matched based on shared values and impact priorities.",
  },
  {
    n: "4",
    title: "Support Specific Goals",
    desc: "Funding is directed to real needs, not general fundraising.",
  },
  {
    n: "5",
    title: "Track Progress & Outcomes",
    desc: "Athletes share updates. We track activities and measure impact.",
  },
  {
    n: "6",
    title: "Generate Impact Reports",
    desc: "Sponsors receive transparent reports with real stories and data.",
  },
]

function HowItWorksSection() {
  return (
    <section className="bg-[#f8fafc] w-full py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-bold text-[#3d54f2] text-[12px] tracking-[1.8px] uppercase mb-3">
            HOW PEKTUS WORKS
          </p>
          <h2 className="font-bold text-[#121224] text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15]">
            A simple journey. A lasting impact.
          </h2>
        </div>
        <div
          className="overflow-x-auto -mx-5 px-5"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="relative flex gap-0 min-w-max">
            <div
              className="absolute border-2 border-[#99adf7] border-dashed h-px top-[19px]"
              style={{ left: 20, width: (STEPS.length - 1) * 224 }}
            />
            {STEPS.map((step) => (
              <div
                key={step.n}
                className="flex flex-col gap-[14px] w-[224px] pr-4"
              >
                <div className="bg-[#3d54f2] w-10 h-10 rounded-[20px] flex items-center justify-center text-white font-bold text-[14px] shrink-0 z-10">
                  {step.n}
                </div>
                <p className="font-bold text-[#121224] text-[14px] leading-[1.4] w-[204px]">
                  {step.title}
                </p>
                <p className="font-normal text-[#666685] text-[13px] leading-[1.55] w-[204px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── HOW WE MEASURE (Impact areas + SDG) ─────────────────────────────────────
const IMPACT_AREAS = [
  {
    emoji: "🏃",
    label: "Youth Development",
    desc: "Empowering young people to grow, lead and thrive.",
    bg: "rgba(250,115,46,0.2)",
    fg: "#fa732e",
  },
  {
    emoji: "♀",
    label: "Women & Girls in Sport",
    desc: "Opening doors and creating pathways for women and girls in sport.",
    bg: "rgba(250,64,140,0.2)",
    fg: "#fa408c",
  },
  {
    emoji: "⚽",
    label: "Grassroots Sport",
    desc: "Strengthening local sport and building communities.",
    bg: "rgba(64,166,250,0.2)",
    fg: "#40a6fa",
  },
  {
    emoji: "❤",
    label: "Health & Wellbeing",
    desc: "Supporting physical and mental health through sport.",
    bg: "rgba(51,199,140,0.2)",
    fg: "#33c78c",
  },
  {
    emoji: "⚖",
    label: "Equity & Inclusion",
    desc: "Ensuring access and celebrating diversity.",
    bg: "rgba(250,191,26,0.2)",
    fg: "#fabf1a",
  },
  {
    emoji: "🏘",
    label: "Community Inclusion",
    desc: "Bringing communities together through shared sport.",
    bg: "rgba(140,89,250,0.2)",
    fg: "#8c59fa",
  },
  {
    emoji: "🌱",
    label: "Environmental Sustainability",
    desc: "Protecting our planet through sustainable practices.",
    bg: "rgba(51,209,102,0.2)",
    fg: "#33d166",
  },
  {
    emoji: "💼",
    label: "Skills & Employability",
    desc: "Developing skills today for better opportunities.",
    bg: "rgba(26,153,250,0.2)",
    fg: "#1a99fa",
  },
  {
    emoji: "🚀",
    label: "Social Mobility",
    desc: "Breaking down barriers to create equal pathways in sport for all.",
    bg: "rgba(217,64,191,0.2)",
    fg: "#d940bf",
  },
]

function HowWeMeasureSection() {
  return (
    <section className="bg-gradient-to-b from-[#713cb1] via-[#2b1259] to-[#2b1259] w-full py-20">
      <div className="flex flex-col items-center gap-9 px-5 sm:px-8">
        {/* Header */}
        <div className="text-center ">
          <p className="font-bold text-[#f5c518] text-[11px] tracking-[2px] uppercase mb-4">
            HOW WE MEASURE IMPACT
          </p>
          <h2 className="text-center font-bold text-white text-[clamp(2rem,5vw,3.25rem)] leading-[1.15] mb-4 w-full text-center sm:whitespace-nowrap text-[40px]">
            Measure what{" "}
            <em
              className="font-bold italic text-[#facc33] not-italic"
              style={{ fontStyle: "italic" }}
            >
              matters
            </em>
            .<br className="sm:hidden" /> Reward real{" "}
            <em
              className="font-bold italic text-[#facc33]"
              style={{ fontStyle: "italic" }}
            >
              impact
            </em>
            .
          </h2>
          <p className="font-normal text-[#b8b8db] text-[16px] leading-[1.65] max-w-4xl mx-auto">
            The Pektus Impact Framework transforms sponsorship into measurable
            social value. Every partnership is aligned with clearly defined
            impact outcomes and supported by transparent evidence, helping
            organisations make smarter investment decisions while advancing the
            UN Sustainable Development Goals.
          </p>
        </div>

        {/* Impact area label */}
        <p className="font-medium text-[#8ca6ff] text-[11px] tracking-[2px] uppercase">
          OUR 9 IMPACT AREAS
        </p>

        {/* Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-[941px] w-full">
          {IMPACT_AREAS.map((a) => (
            <div
              key={a.label}
              className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-[12px] overflow-hidden"
            >
              <div className="flex flex-col gap-[10px] px-4 py-5">
                <div
                  className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px]"
                  style={{ backgroundColor: a.bg, color: a.fg }}
                >
                  {a.emoji}
                </div>
                <p className="font-bold text-white text-[12px] leading-[1.4]">
                  {a.label}
                </p>
                <p className="font-normal text-[#b8b8db] text-[11px] leading-[1.5]">
                  {a.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* SDG section */}
        <div className="flex flex-col items-center gap-5 w-full">
          <p className="font-medium text-[#8ca6ff] text-[11px] tracking-[1.5px] uppercase">
            MAPPED TO THE UN SUSTAINABLE DEVELOPMENT GOALS
          </p>
          <div
            className="w-full overflow-x-auto"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <img
              src={imgSdg}
              alt="UN SDGs"
              loading="lazy"
              className="min-w-[600px] w-full max-w-[852px] h-auto mx-auto block"
            />
          </div>
        </div>

        {/* Body text */}
        <p className="font-normal text-[#b8b8db] text-[13px] leading-[1.65] text-center max-w-[820px]">
          Every athlete selects up to{" "}
          <strong className="text-white font-bold">three Impact Areas</strong>,
          allowing sponsors to support initiatives aligned with their CSR
          priorities while maintaining consistent impact reporting across the
          platform.
        </p>
      </div>
    </section>
  )
}

// ─── CONNECTED FOR IMPACT (Hub & Spoke) ──────────────────────────────────────
function ConnectedSection() {
  return (
    <section className="bg-[#f5f8ff] w-full py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        <p className="font-bold text-[#f5c518] text-[12px] tracking-[1.2px] uppercase mb-3">
          CONNECTED FOR IMPACT
        </p>
        <p className="font-bold text-[#4f39f6] text-[clamp(1.25rem,3vw,1.875rem)] leading-[1.4] tracking-[0.4px] mb-4">
          Every role matters. Every connection creates impact.
        </p>
        <p className="font-normal text-[#101828] text-[clamp(15px,2vw,18px)] leading-[1.625] tracking-[-0.44px] mb-8 max-w-[640px]">
          Pektus brings athletes, clubs, sponsors, organisations, professionals
          and supporters together through transparent, impact-driven
          sponsorship.
        </p>

        {/* Desktop: hub-and-spoke diagram */}
        <div className="hidden lg:flex justify-center w-full overflow-x-auto pb-4">
          <div className="relative w-[812px] h-[380px] shrink-0">
            <img
              src={imgDottedCircle}
              alt=""
              loading="lazy"
              className="absolute w-[200px] h-[200px]"
              style={{ left: 306, top: 90 }}
            />
            <img
              src={imgCenterNode}
              alt="Pektus"
              loading="lazy"
              className="absolute w-[100px] h-[100px] rounded-bl-[30px] rounded-tr-[30px] shadow-[0px_4px_16px_rgba(0,0,0,0.12)]"
              style={{ left: 356, top: 140.5 }}
            />
            {[
              {
                label: "Athletes",
                sub1: "Pursuing opportunity",
                sub2: "Emerging talent seeking support.",
                color: "#4f39f6",
                bg: "rgba(79,57,246,0.15)",
                top: 48,
                dotColor: "#4F39F6",
                dotTop: 98,
                corners: "rounded-bl-[30px] rounded-tr-[30px]",
                num: "01",
              },
              {
                label: "Club / Team",
                sub1: "Developing athletes",
                sub2: "Building stronger sporting communities.",
                color: "#e05a3a",
                bg: "#f5c5b8",
                top: 154,
                dotColor: "#E05A3A",
                dotTop: 185,
                corners: "rounded-bl-[30px] rounded-tr-[30px]",
                num: "02",
              },
              {
                label: "Community & Supporters",
                sub1: "Championing potential",
                sub2: "Volunteers, mentors and advocates.",
                color: "#2aacaa",
                bg: "#b2e8e8",
                top: 260,
                dotColor: "#2AACAA",
                dotTop: 272,
                corners: "rounded-bl-[30px] rounded-tr-[30px]",
                num: "03",
              },
            ].map((c) => (
              <div key={c.label}>
                <div
                  className={`absolute h-[82.5px] flex items-center w-[270px] ${c.corners}`}
                  style={{ backgroundColor: c.bg, left: 10, top: c.top }}
                >
                  <div className="pl-[18px] pr-3 py-[10px] flex flex-col gap-[3px] flex-1 text-left">
                    <p className="font-extrabold text-[#101828] text-[13px] leading-[16px]">
                      {c.label}
                    </p>
                    <p className="font-bold text-[#344054] text-[11px] leading-[15px]">
                      {c.sub1}
                    </p>
                    <p className="font-normal text-[#344054] text-[11px] leading-[15px]">
                      {c.sub2}
                    </p>
                  </div>
                  <div
                    className="flex items-center justify-center rounded-[24px] size-[48px] mr-3 ml-auto shrink-0"
                    style={{ backgroundColor: c.color }}
                  >
                    <p className="text-white font-extrabold text-[14px]">
                      {c.num}
                    </p>
                  </div>
                </div>
                <div
                  className="absolute size-[10px] rounded-full"
                  style={{
                    backgroundColor: c.dotColor,
                    left:
                      Math.round(
                        406 -
                          Math.sqrt(
                            Math.max(0, 10000 - Math.pow(c.dotTop - 190, 2)),
                          ),
                      ) - 5,
                    top: c.dotTop - 5,
                  }}
                />
              </div>
            ))}
            {[
              {
                label: "Sponsor / Business",
                sub1: "Creating impact",
                sub2: "Investing in people and purpose.",
                color: "#c8950a",
                bg: "#f5e4a0",
                top: 48,
                dotColor: "#C8950A",
                dotLeft: 451,
                dotTop: 98,
                num: "04",
                corners: "rounded-br-[30px] rounded-tl-[30px]",
              },
              {
                label: "Organisation / Foundation",
                sub1: "Driving change",
                sub2: "Education, research and community programmes.",
                color: "#5daa4a",
                bg: "#d4edcc",
                top: 154,
                dotColor: "#5DAA4A",
                dotLeft: 501,
                dotTop: 185,
                num: "05",
                corners: "rounded-br-[30px] rounded-tl-[30px]",
              },
              {
                label: "Sports Professional",
                sub1: "Sharing expertise",
                sub2: "Coaches, officials and practitioners.",
                color: "#2563eb",
                bg: "#b8d4f5",
                top: 268,
                dotColor: "#2563EB",
                dotLeft: 451,
                dotTop: 272,
                num: "06",
                corners: "rounded-br-[30px] rounded-tl-[30px]",
              },
            ].map((c) => (
              <div key={c.label}>
                <div
                  className={`absolute h-[72px] flex items-center w-[270px] ${c.corners}`}
                  style={{ backgroundColor: c.bg, left: 532, top: c.top }}
                >
                  <div
                    className="flex items-center justify-center rounded-[24px] size-[48px] ml-0 shrink-0"
                    style={{ backgroundColor: c.color }}
                  >
                    <p className="text-white font-extrabold text-[14px]">
                      {c.num}
                    </p>
                  </div>
                  <div className="pl-[10px] pr-[18px] py-[10px] flex flex-col gap-[3px] flex-1 text-left">
                    <p className="font-extrabold text-[#101828] text-[13px] leading-[16px]">
                      {c.label}
                    </p>
                    <p className="font-bold text-[#344054] text-[11px] leading-[15px]">
                      {c.sub1}
                    </p>
                    <p className="font-normal text-[#344054] text-[11px] leading-[15px]">
                      {c.sub2}
                    </p>
                  </div>
                </div>
                <div
                  className="absolute size-[10px] rounded-full"
                  style={{
                    backgroundColor: c.dotColor,
                    left: c.dotLeft,
                    top: c.dotTop,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / tablet: 2-col grid of role pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:hidden">
          {[
            {
              label: "Athletes",
              sub1: "Pursuing opportunity",
              color: "#4f39f6",
              bg: "rgba(79,57,246,0.1)",
              num: "01",
            },
            {
              label: "Club / Team",
              sub1: "Developing athletes",
              color: "#e05a3a",
              bg: "#fde8e0",
              num: "02",
            },
            {
              label: "Community & Supporters",
              sub1: "Championing potential",
              color: "#2aacaa",
              bg: "#e0f5f5",
              num: "03",
            },
            {
              label: "Sponsor / Business",
              sub1: "Creating impact",
              color: "#c8950a",
              bg: "#fef9e0",
              num: "04",
            },
            {
              label: "Organisation / Foundation",
              sub1: "Driving change",
              color: "#5daa4a",
              bg: "#e8f5e3",
              num: "05",
            },
            {
              label: "Sports Professional",
              sub1: "Sharing expertise",
              color: "#2563eb",
              bg: "#e0ecfb",
              num: "06",
            },
          ].map((c) => (
            <div
              key={c.label}
              className="flex flex-col items-center gap-2 rounded-2xl py-4 px-3"
              style={{ backgroundColor: c.bg }}
            >
              <div
                className="flex items-center justify-center rounded-full size-[36px]"
                style={{ backgroundColor: c.color }}
              >
                <p className="text-white font-extrabold text-[12px]">{c.num}</p>
              </div>
              <p className="font-extrabold text-[#101828] text-[12px] leading-[1.3]">
                {c.label}
              </p>
              <p className="font-normal text-[#344054] text-[11px] leading-[1.4]">
                {c.sub1}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            window.location.href = "/impact"
          }}
          className="font-bold text-[#4f39f6] text-[16px] leading-[24px] tracking-[-0.31px] mt-8 hover:underline"
        >
          See how we create impact for all →
        </button>
      </div>
    </section>
  )
}

// ─── RESEARCH SECTION ─────────────────────────────────────────────────────────
const RESEARCH_PAPERS = [
  {
    title: "From Field to Frameworks",
    desc: "Applying innovation models to build a sustainable sports sponsorship ecosystem.",
    date: "Oct 2025",
  },
  {
    title: "Opening the Gate",
    desc: "A comparative design analysis of onboarding in athlete-facing digital platforms.",
    date: "Jan 2026",
  },
  {
    title: "Designing Fair Entry",
    desc: "The Open Entry Framework and a trust-first sponsorship pathway.",
    date: "Feb 2026",
  },
  {
    title: "The Pektus Framework™",
    desc: "A standardised measurement framework for trust-based impact sponsorship.",
    date: "Jul 2026",
  },
]

const RESEARCH_IN_PROGRESS = [
  "Athlete Impact Intelligence",
  "Trust-Based Sponsorship Matching",
  "Impact Measurement Methodology",
  "Digital Impact Profiles",
  "Ethical Verification & Safeguarding",
  "CSR & ESG Alignment",
]

const TIMELINE_STEPS = [
  {
    date: "Oct 2025 - Jan 2026",
    label: "Field Research",
    desc: "Exploring the barriers and opportunities in grassroots sports sponsorship.",
    color: "#3b52eb",
  },
  {
    date: "Jan - July 2026",
    label: "Framework Development",
    desc: "Establishing our research and the Pektus Framework™ for fair sponsorship.",
    color: "#6b45e0",
  },
  {
    date: "June 2026 - Present",
    label: "Stakeholder Engagement",
    desc: "Engaging athletes, clubs, universities, businesses and communities.",
    color: "#17b899",
  },
  {
    date: "2026 – 2027",
    label: "Impact Engine Research",
    desc: "Developing models, metrics and prototypes for the next phase.",
    color: "#f29e0d",
    dimDate: true,
  },
  {
    date: "August 2026 – 2027",
    label: "Leeds Impact Pilot",
    desc: "Testing solutions in real-world settings and learning with partners.",
    color: "#f55e21",
    dimDate: true,
  },
  {
    date: "August 2027",
    label: "Platform Launch",
    desc: "Scaling technology and partnerships to maximise impact.",
    color: "#8c40f2",
    dimDate: true,
  },
]

function ResearchSection({ onPilot }: { onPilot: () => void }) {
  return (
    <section className="bg-[#f5f7fc] w-full py-16 sm:py-20">
      <div className="px-5 sm:px-10 lg:px-20 max-w-[1440px] mx-auto items-center flex flex-col gap-10">
        {/* Header */}
        <div className="items-center max-w-[900px]">
          <p className="text-center font-bold text-[#384feb] text-[14px] tracking-[1.5px] uppercase mb-4">
            RESEARCH-LED. COMMUNITY-VALIDATED. TECHNOLOGY-ENABLED.
          </p>
          <h2 className="text-center font-bold text-[#121224] text-[clamp(1.5rem,4vw,3.25rem)] leading-[1.1] mb-4 w-full">
            From Research to Real-World Impact
          </h2>
          <p className="text-center font-normal text-[#80809e] text-[16px] leading-[1.6] max-w-[900px]">
            Every capability within Pektus begins with research, evolves through
            real-world pilots, and matures into technology that serves athletes,
            organisations, and communities.
          </p>
        </div>

        {/* Pipeline */}
        <div className="flex flex-wrap items-center gap-3">
          {["RESEARCH", "FRAMEWORK", "PILOT", "TECHNOLOGY", "IMPACT"].map(
            (label, i) => {
              const colors: Record<string, [string, string]> = {
                RESEARCH: ["rgba(61,84,242,0.18)", "#3d54f2"],
                FRAMEWORK: ["rgba(115,82,235,0.18)", "#7352eb"],
                PILOT: ["rgba(51,199,140,0.18)", "#33c78c"],
                TECHNOLOGY: ["rgba(26,153,250,0.18)", "#1a99fa"],
                IMPACT: ["rgba(250,191,26,0.18)", "#fabf1a"],
              }
              const [bg, fg] = colors[label]
              return (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="rounded-full px-4 py-[7px] border"
                    style={{
                      backgroundColor: bg,
                      borderColor: fg
                        .replace(")", ", 0.6)")
                        .replace("rgb", "rgba"),
                    }}
                  >
                    <p
                      className="font-semibold text-[11px] tracking-[0.8px]"
                      style={{ color: fg }}
                    >
                      {label}
                    </p>
                  </div>
                  {i < 4 && <p className="text-[#8080b2] text-[14px]">→</p>}
                </div>
              )
            },
          )}
        </div>

        {/* 3 research cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1 — Established Foundations */}
          <div className="rounded-2xl overflow-hidden border border-[#e5e7eb] bg-white flex flex-col shadow-sm">
            {/* Accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#5b5bd6] to-[#818cf8]" />
            {/* Header */}
            <div className="flex items-center gap-4 px-6 pt-6 pb-4">
              <div className="bg-[#eef2ff] rounded-2xl size-[52px] flex items-center justify-center shrink-0">
                <svg className="size-[24px]" fill="none" viewBox="0 0 28 28">
                  <path
                    d={svgPaths.p1a4e4ee0}
                    stroke="#5b5bd6"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#111827] text-[17px] leading-[1.2]">
                  Established Foundations
                </p>
                <p className="font-normal text-[#7c7cf8] text-[12px] mt-0.5">
                  Researched &amp; published
                </p>
              </div>
            </div>
            {/* Papers list */}
            <div className="px-6 pb-6 flex flex-col gap-0 flex-1">
              {RESEARCH_PAPERS.map((paper, i) => (
                <div key={paper.title}>
                  <div className="flex gap-3 items-start py-3">
                    <div className="bg-[#eef2ff] rounded-lg size-[30px] flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="size-[15px]"
                        fill="none"
                        viewBox="0 0 18 18"
                      >
                        <path
                          d={svgPaths.p26ce0680}
                          stroke="#5b5bd6"
                          strokeLinecap="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#111827] text-[13px] leading-[1.35]">
                        {paper.title}
                      </p>
                      <p className="font-normal text-[#6b7280] text-[12px] leading-[1.5] mt-0.5">
                        {paper.desc}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#5b5bd6] bg-[#eef2ff] rounded-full px-2 py-0.5 shrink-0 mt-0.5 whitespace-nowrap">
                      {paper.date}
                    </span>
                  </div>
                  {i < RESEARCH_PAPERS.length - 1 && (
                    <div className="h-px bg-[#f3f4f6]" />
                  )}
                </div>
              ))}
              <div className="h-px bg-[#e5e7eb] mt-2 mb-3" />
              <a
                href="https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Agarpao%2C%20Juvy%20Lalaine%22&l=list&p=1&s=10&sort=bestmatch"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="flex items-center gap-2 text-[#5b5bd6] font-semibold text-[13px] hover:underline">
                  <svg className="size-[15px]" fill="none" viewBox="0 0 18 18">
                    <path
                      d={svgPaths.p2469c80}
                      stroke="#5b5bd6"
                      strokeWidth="2"
                    />
                  </svg>
                  View all publications →
                </button>
              </a>
            </div>
          </div>

          {/* Card 2 — Research in Progress */}
          <div className="rounded-2xl overflow-hidden border border-[#e5e7eb] bg-white flex flex-col shadow-sm">
            <div className="h-1 w-full bg-gradient-to-r from-[#f76b15] to-[#fbbf24]" />
            <div className="flex items-center gap-4 px-6 pt-6 pb-4">
              <div className="bg-[#fff7ed] rounded-2xl size-[52px] flex items-center justify-center shrink-0">
                <svg className="size-[24px]" fill="none" viewBox="0 0 28 28">
                  <path
                    d={svgPaths.p37bfc3a0}
                    stroke="#f76b15"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#111827] text-[17px] leading-[1.2]">
                  Research in Progress
                </p>
                <p className="font-normal text-[#f97316] text-[12px] mt-0.5">
                  Actively investigating
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 flex flex-col gap-0 flex-1">
              {RESEARCH_IN_PROGRESS.map((item, i) => (
                <div key={item}>
                  <div className="flex gap-3 items-center py-[10px]">
                    <div className="size-[28px] rounded-lg bg-[#fff7ed] flex items-center justify-center shrink-0">
                      <div className="size-[7px] rounded-sm bg-[#f76b15]" />
                    </div>
                    <p className="font-semibold text-[#111827] text-[13px]">
                      {item}
                    </p>
                  </div>
                  {i < RESEARCH_IN_PROGRESS.length - 1 && (
                    <div className="h-px bg-[#f3f4f6]" />
                  )}
                </div>
              ))}
              <div className="mt-auto pt-4">
                <div className="bg-[#fff7ed] rounded-xl px-4 py-3 border border-[#fed7aa]">
                  <p className="text-[#92400e] text-[12px] font-medium leading-[1.5]">
                    📋 Each workstream feeds directly into the Pektus Platform
                    and pilot design.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 — Pilot & Collaboration */}
          <div className="rounded-2xl overflow-hidden border border-[#e5e7eb] bg-white flex flex-col shadow-sm">
            <div className="h-1 w-full bg-gradient-to-r from-[#16a34a] to-[#34d399]" />
            <div className="flex items-center gap-4 px-6 pt-6 pb-4">
              <div className="bg-[#f0fdf4] rounded-2xl size-[52px] flex items-center justify-center shrink-0">
                <svg className="size-[24px]" fill="none" viewBox="0 0 28 28">
                  <path
                    d={svgPaths.p3417ab00}
                    stroke="#16a34a"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div>
                <p className="font-bold text-[#111827] text-[17px] leading-[1.2]">
                  Pilot &amp; Collaboration
                </p>
                <p className="font-medium text-[#16a34a] text-[12px] mt-0.5">
                  Help shape what's next
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 flex flex-col flex-1">
              <div className="flex flex-col gap-0 flex-1">
                {[
                  {
                    t: "Leeds Impact Pilot",
                    d: "First-world pilot with 30 grassroots athletes across institutional and independent pathways.",
                  },
                  {
                    t: "Athlete & Coach Input",
                    d: "Interview and workshop feedback to design athlete-first solutions.",
                  },
                  {
                    t: "Club & University Partnerships",
                    d: "Working with clubs and universities to validate the framework.",
                  },
                  {
                    t: "Business Pilot Partners",
                    d: "Forward-thinking organisations helping shape the future of responsible sponsorship.",
                  },
                ].map((item, i, arr) => (
                  <div key={item.t}>
                    <div className="flex gap-3 items-start py-[10px]">
                      <div className="size-[28px] rounded-lg bg-[#f0fdf4] flex items-center justify-center shrink-0 mt-0.5">
                        <div className="size-[7px] rounded-full bg-[#16a34a]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#111827] text-[13px]">
                          {item.t}
                        </p>
                        <p className="font-normal text-[#6b7280] text-[12px] leading-[1.5] mt-0.5">
                          {item.d}
                        </p>
                      </div>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="h-px bg-[#f3f4f6]" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl p-4 flex items-start gap-3">
                <svg
                  className="size-[20px] shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 22 22"
                >
                  <path
                    d={svgPaths.pe6b0f80}
                    stroke="#16a34a"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
                <div>
                  <p className="font-normal text-[#14532d] text-[12px] leading-[1.5] mb-1">
                    Your involvement today helps build a fairer, more
                    transparent sports ecosystem for all.
                  </p>
                  <button
                    onClick={onPilot}
                    className="font-bold text-[#16a34a] text-[13px] hover:underline"
                  >
                    Join the Leeds Pilot →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Journey timeline */}
        <div className="bg-[#1a173d] rounded-[14px] px-5 sm:px-10 py-7 flex flex-col items-center gap-5 w-full overflow-hidden">
          <p className="font-bold text-[#8ca6ff] text-[14px] text-center tracking-[2px]">
            OUR JOURNEY SO FAR
          </p>
          <div
            className="overflow-x-auto w-full scrollbar-hide"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="relative w-[1360px] h-[152px]">
              <div
                className="absolute h-[2px] bg-[#474d8c]"
                style={{ left: 113, top: 47, width: 1134 }}
              />
              {TIMELINE_STEPS.map((step, i) => (
                <div
                  key={step.label}
                  className="absolute flex flex-col gap-2 items-center pt-2 px-1 w-[226px]"
                  style={{ left: i * 226, top: 0 }}
                >
                  <p
                    className={`font-medium text-[10px] text-center tracking-[0.5px] h-[14px] ${
                      step.dimDate ? "text-[#737899]" : "text-[#a6bfff]"
                    }`}
                  >
                    {step.date}
                  </p>
                  <div
                    className="rounded-[18px] size-[36px] shrink-0 flex items-center justify-center z-10 border-2"
                    style={{
                      backgroundColor: step.color,
                      borderColor: step.color + "8c",
                    }}
                  >
                    <span className="text-white text-[10px]">●</span>
                  </div>
                  <p className="font-semibold text-white text-[12px] text-center leading-[1.4] w-[180px]">
                    {step.label}
                  </p>
                  <p className="font-normal text-[#8085ad] text-[10.5px] text-center leading-[1.48] w-[170px]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-2 text-center w-full">
            <div className="flex items-center gap-2 justify-center">
              <span className="text-[#facc33]">★</span>
              <p className="font-normal text-white text-[13px] sm:text-[14px]">
                <strong className="font-bold">
                  Research today. Real impact tomorrow.
                </strong>{" "}
                Together, we can unlock opportunity for every talented athlete.
              </p>
            </div>
            <span className="hidden sm:inline text-[#7373a6]">•</span>
            <a
              href="https://zenodo.org/records/21181254"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#8ca6ff] text-[13px] sm:text-[14px] hover:underline"
            >
              Learn more about the Pektus Framework™ →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── SHARED CTA ───────────────────────────────────────────────────────────────
// ─── ROOT COMPONENT ───────────────────────────────────────────────────────────
export function PilotHomePage() {
  const { openPilotModal } = usePilotModal()
  preloadImage(imgHero)
  useSEO({
    title: "Impact Sponsorship for Underserved Athletes",
    description:
      "Pektus connects underserved and emerging athletes with mission-driven sponsors. Join the pilot and help shape the future of fair, transparent, impact-led sponsorship.",
    keywords:
      "athlete sponsorship, impact sponsorship, grassroots sport, underserved athletes, sports funding, community sport, fair sponsorship platform",
    canonical: "https://pektus.co.uk",
  })
  return (
    <div className="min-h-screen bg-[#0a0a14] flex flex-col">
      <HeroSection onPilot={() => openPilotModal()} />
      <TrustedSection />
      <IspSection onPilot={() => openPilotModal()} />
      <TheProblemSection />
      <OurSolutionSection onPilot={() => openPilotModal()} />
      <ConnectedSection />
      <GetInvolvedSection onPilot={(s) => openPilotModal(s)} />
      <HowItWorksSection />
      <HowWeMeasureSection />
      <ResearchSection onPilot={() => openPilotModal()} />
      <SharedCTA />
    </div>
  )
}
