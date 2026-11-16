import imgHero from "@/imports/Leeds100/690fe36002f7f437861c045d763dbc310d36e2ae.png"
import imgFemaleAthlete from "@/imports/Leeds100/5869fffc1c4b3cd47ff02a2625090a633e5bca33.png"
import imgAthletes from "@/imports/Leeds100/0775d11da46845b2f13909183fba6154210e7d2a.png"
import imgClubsTeams from "@/imports/Leeds100/78e4f31bb57bb814c7abb3334e5a1fa767279280.png"
import imgSponsor from "@/imports/Leeds100/b669861c7407f9e0376f5de6ade95cac4f36e9fb.png"
import imgOrg from "@/imports/Leeds100/cf0b99a94beaff1746939acbc8c91a3f4c046f76.png"
import imgSports from "@/imports/Leeds100/9c000acdceac1e0158f2941fa7bccc0c37291043.png"
import imgCommunity from "@/imports/Leeds100/37e93f75e554587003495954eeb4ae33955bd720.png"
import imgFormBg from "@/imports/Leeds100/f5345745dfb12ff01adb8458b4c0f6858ad46541.png"
import { useEffect, useState } from "react"
import { useSEO } from "../utils/seo"
import { usePilotModal } from "../context/PilotModalContext"
import { SharedCTA } from "../components/SharedCTA"
import { fetchCommunitySummary } from "../services/profiles"

const VALUE_PROPS = [
  {
    d: "M7.40053 20.6H16.1998M4.10079 25H23.8992M16.1998 25C18.2418 25 20.2002 24.1888 21.6441 22.7447C23.088 21.3007 23.8992 19.3422 23.8992 17.3C23.8992 15.2578 23.088 13.2993 21.6441 11.8553C20.2002 10.4112 18.2418 9.6 16.1998 9.6H15.0999M10.7003 16.2H12.9001M14 7.4V4.1C14 3.80826 13.8841 3.52847 13.6778 3.32218C13.4716 3.11589 13.1918 3 12.9001 3H10.7003C10.4085 3 10.1288 3.11589 9.92251 3.32218C9.71624 3.52847 9.60035 3.80826 9.60035 4.1V7.4M10.7003 14C10.1168 14 9.5573 13.7682 9.14475 13.3556C8.73221 12.9431 8.50044 12.3835 8.50044 11.8V7.4H15.0999V11.8C15.0999 12.3835 14.8681 12.9431 14.4556 13.3556C14.0431 13.7682 13.4835 14 12.9001 14H10.7003Z",
    title: "Research-led",
    desc: "Built on published research and the Pektus Framework™",
    vb: "0 0 28 28",
  },
  {
    d: "M18.4 23.8992V21.6994C18.4 20.5325 17.9364 19.4135 17.1113 18.5884C16.2861 17.7633 15.167 17.2997 14 17.2997H7.4C6.23305 17.2997 5.11389 17.7633 4.28873 18.5884C3.46357 19.4135 3 20.5325 3 21.6994V23.8992M18.4 4.2415C19.3435 4.48609 20.1791 5.03703 20.7756 5.80785C21.3722 6.57866 21.6958 7.52572 21.6958 8.50036C21.6958 9.47501 21.3722 10.4221 20.7756 11.1929C20.1791 11.9637 19.3435 12.5146 18.4 12.7592M25 23.8991V21.6993C24.9993 20.7244 24.6748 19.7775 24.0775 19.007C23.4802 18.2366 22.6439 17.6863 21.7 17.4426M15.1 8.50044C15.1 10.9303 13.1301 12.9001 10.7 12.9001C8.26995 12.9001 6.3 10.9303 6.3 8.50044C6.3 6.07058 8.26995 4.10079 10.7 4.10079C13.1301 4.10079 15.1 6.07058 15.1 8.50044Z",
    title: "Community-powered",
    desc: "Designed with real people, for real impact",
    vb: "0 0 28 28",
  },
  {
    d: "M14.661 24.7792C16.7066 23.0126 22.7984 17.2925 22.7984 11.8001C22.7984 9.46618 21.8714 7.22783 20.2214 5.57749C18.5714 3.92715 16.3335 3 14 3C11.6665 3 9.4286 3.92715 7.77858 5.57749C6.12856 7.22783 5.20158 9.46618 5.20158 11.8001C5.20158 17.2925 11.2934 23.0126 13.339 24.7792C13.5296 24.9225 13.7616 25 14 25C14.2384 25 14.4704 24.9225 14.661 24.7792Z",
    title: "Built in Leeds",
    desc: "Testing locally, learning globally",
    vb: "0 0 28 28",
  },
  {
    d: "M4.61551 16.0311C4.79173 16.1418 4.99573 16.2001 5.2038 16.1994H12.9005C13.0783 16.1988 13.2537 16.2414 13.4115 16.3235C13.5692 16.4056 13.7048 16.5248 13.8064 16.6707C13.908 16.8167 13.9727 16.9852 13.995 17.1617C14.0172 17.3382 13.9963 17.5174 13.934 17.684L11.8229 24.3043C11.7899 24.4246 11.7987 24.5525 11.8479 24.6671C11.8971 24.7817 11.9838 24.8762 12.0937 24.935C12.2037 24.9938 12.3304 25.0135 12.453 24.9908C12.5756 24.9682 12.6869 24.9045 12.7685 24.8102L23.6538 13.5931C23.7849 13.4315 23.8675 13.236 23.8919 13.0293C23.9163 12.8227 23.8816 12.6133 23.7918 12.4256C23.7019 12.2379 23.5607 12.0795 23.3845 11.9689C23.2083 11.8582 23.0043 11.7999 22.7962 11.8006H15.0995C14.9217 11.8012 14.7463 11.7586 14.5885 11.6765C14.4308 11.5944 14.2952 11.4752 14.1936 11.3293C14.092 11.1833 14.0273 11.0148 14.005 10.8383C13.9828 10.6618 14.0037 10.4826 14.066 10.316L16.1771 3.69568C16.2101 3.57543 16.2013 3.4475 16.1521 3.3329C16.1029 3.21829 16.0162 3.12383 15.9063 3.065C15.7963 3.00618 15.6696 2.98649 15.547 3.00917C15.4244 3.03185 15.3131 3.09555 15.2315 3.18982L4.34617 14.4069C4.21509 14.5685 4.13254 14.764 4.10813 14.9707C4.08371 15.1773 4.11842 15.3867 4.20824 15.5744C4.29805 15.7621 4.43928 15.9205 4.61551 16.0311Z",
    title: "Designed to scale",
    desc: "A model for fair sponsorship, anywhere",
    vb: "0 0 28 28",
  },
]

const TIMELINE = [
  { month: "July", label: "Pilot opens" },
  { month: "August", label: "Surveys & interviews" },
  { month: "September", label: "Club visits & prototype development" },
  { month: "October", label: "Prototype testing" },
  { month: "November", label: "Research insights" },
  { month: "2027", label: "Platform launch" },
]

const ROLE_CARDS = [
  {
    img: imgAthletes,
    accentColor: "#4f39f6",
    gradient: "from-[rgba(79,57,246,0.65)]",
    title: "Athletes",
    headline: "Turn your potential into opportunity.",
    body: "Create your athlete profile and connect with organisations that invest in talent, purpose and community impact.",
    stakeholder: "Athlete",
  },
  {
    img: imgClubsTeams,
    accentColor: "#e05a3a",
    gradient: "from-[rgba(224,90,58,0.65)]",
    title: "Clubs / Teams",
    headline: "Help more athletes stay in sport.",
    body: "Partner with Pektus to unlock funding opportunities, showcase your impact and support the next generation of athletes.",
    stakeholder: "Club / Team",
  },
  {
    img: imgSponsor,
    accentColor: "#c8950a",
    gradient: "from-[rgba(200,149,10,0.65)]",
    title: "Sponsor / Business",
    headline: "Support talent. Measure real impact.",
    body: "Fund verified athlete needs while receiving transparent reporting aligned with your CSR, ESG and community goals.",
    stakeholder: "Sponsor / Business",
  },
  {
    img: imgOrg,
    accentColor: "#5daa4a",
    gradient: "from-[rgba(93,170,74,0.65)]",
    title: "Organisation / Foundation",
    headline: "Multiply the impact of your programmes.",
    body: "Collaborate on research, funding and community initiatives that create measurable opportunities through sport.",
    stakeholder: "Organisation / Foundation",
  },
  {
    img: imgSports,
    accentColor: "#2563eb",
    gradient: "from-[rgba(37,99,235,0.65)]",
    title: "Sports Professionals",
    headline: "Help shape the next generation.",
    body: "Refer athletes, share your expertise and strengthen the sporting ecosystem through trusted collaboration.",
    stakeholder: "Sports Professional",
  },
  {
    img: imgCommunity,
    accentColor: "#2aacaa",
    gradient: "from-[rgba(42,172,170,0.65)]",
    title: "Community & Supporters",
    headline: "Every act of support changes a journey.",
    body: "Volunteer, mentor or champion talented athletes and help unlock opportunities where needed most.",
    stakeholder: "Community & Supporters",
  },
]

const BENEFITS = [
  "Shape future platform features",
  "Influence ongoing research",
  "Join workshops and testing sessions",
  "Access pilot updates and insights",
  "Be recognised as an early contributor",
  "Help build a fairer sponsorship ecosystem",
]

// ─── HERO ────────────────────────────────────────────────────────────────────
function HeroSection({
  onPilot,
  foundingContributors,
}: {
  onPilot: () => void
  foundingContributors: number | null
}) {
  return (
    <section className="relative min-h-[90vh] md:h-[857px] flex flex-col justify-end overflow-hidden">
      <img
        src={imgHero}
        alt="Leeds city skyline"
        loading="eager"
        decoding="sync"
        fetchpriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,56,56,0.8) 0%, rgba(12,12,15,0.6) 50%, rgba(39,39,39,0.9) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-16 pt-24">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-end justify-between">
          {/* Left */}
          <div className="flex-1 max-w-[720px]">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-[#f5c518] h-[2px] w-10 rounded-full shrink-0" />
              <p className="font-bold text-[#f5c518] text-[12px] uppercase tracking-widest">
                The Leeds 100
              </p>
            </div>
            <h1 className="font-extrabold text-white text-[clamp(2rem,5.5vw,3.5rem)] leading-[1.1] mb-6">
              Leeds is helping build the future of{" "}
              <span className="text-[#f5c518]">fair</span> sponsorship.
            </h1>
            <p className="font-normal text-[#e5e7eb] text-[clamp(0.95rem,1.8vw,1rem)] leading-[1.6] max-w-[580px] mb-6">
              {
                "We're inviting athletes, clubs, businesses, universities and community organisations across Leeds to become Founding Contributors to the first Pektus Pilot."
              }
            </p>
            {/* Mobile-only CTA (stats card is desktop-only) */}
            <button
              onClick={onPilot}
              className="lg:hidden mb-6 flex items-center gap-2 h-11 px-5 rounded-full bg-[#f5c518] text-[#0a0a14] font-bold text-[14px] hover:opacity-90 transition-opacity"
            >
              Be a founding contributor
              <svg className="size-4" fill="none" viewBox="0 0 16 16">
                <path
                  d="M3.3328 8H12.6672M8 3.3328L12.6672 8L8 12.6672"
                  stroke="#0a0a14"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
            {/* Value props */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-white/10">
              {VALUE_PROPS.map(({ d, title, desc, vb }) => (
                <div key={title} className="flex flex-col gap-3">
                  <svg className="size-7" fill="none" viewBox={vb}>
                    <path
                      d={d}
                      stroke="#a78bfa"
                      strokeLinecap="round"
                      strokeWidth="2"
                    />
                  </svg>
                  <p className="font-bold text-[#f9fafb] text-[13px] sm:text-[14px]">
                    {title}
                  </p>
                  <p className="font-normal text-[#94a3b8] text-[11px] sm:text-[12px] leading-[1.5]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: stats card — desktop only */}
          <div className="hidden lg:flex bg-[#10101a] border border-white/10 rounded-[24px] p-8 shadow-[0px_20px_20px_black] shrink-0 w-[298px] flex-col gap-8">
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-[#f5c518] text-[12px] uppercase tracking-wide">
                The Leeds 100
              </p>
              <div className="flex items-baseline gap-1 font-extrabold">
                <span className="text-white text-[72px] leading-none">
                  {foundingContributors === null
                    ? "—"
                    : foundingContributors.toLocaleString()}
                </span>
                <span className="text-[#f5c518] text-[40px] leading-none">
                  / 100
                </span>
              </div>
              <p className="font-medium text-[#94a3b8] text-[14px]">
                Founding Contributors
              </p>
            </div>
            <div className="h-px bg-white/10" />
            <button
              onClick={onPilot}
              className="flex items-center gap-2 font-bold text-[#f5c518] text-[13px] hover:opacity-80 transition-opacity"
            >
              Be a founding contributor
              <svg className="size-4" fill="none" viewBox="0 0 16 16">
                <path
                  d="M3.3328 8H12.6672M8 3.3328L12.6672 8L8 12.6672"
                  stroke="#F5C518"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── WHY LEEDS ───────────────────────────────────────────────────────────────
function WhyLeedsSection({ onPilot }: { onPilot: () => void }) {
  return (
    <section className="bg-white w-full py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Left: text — matches original w-[449px] */}
          <div className="shrink-0 w-full lg:w-[449px]">
            <div className="h-[41px] relative mb-[2px]">
              <div className="absolute bg-[#e0e7ff] flex items-center px-[15px] py-[3px] rounded-full top-[1.5px] left-0">
                <p className="font-bold text-[#432dd7] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
                  Pektus pilot
                </p>
              </div>
            </div>
            <h2 className="font-extrabold text-[#101828] text-[clamp(2rem,4vw,3rem)] leading-[1.25] tracking-[0.7px] mb-4">
              Why Leeds?
            </h2>
            <p className="font-normal text-black text-[18px] leading-[1.625] tracking-[-0.44px] pt-4">
              {
                "Leeds has one of the UK's strongest sporting ecosystems, from world-class universities and professional clubs to thriving grassroots communities."
              }
            </p>
            <p className="font-normal text-[#0a0a14] text-[16px] leading-[1.6] pt-4 mb-[30px]">
              {
                "Rather than building Pektus in isolation, we're building it alongside the people who will use it first."
              }
            </p>
            <button
              onClick={onPilot}
              className="font-bold text-[#4f39f6] text-[16px] leading-[24px] tracking-[-0.31px] hover:underline"
            >
              Get involved &rarr;
            </button>
          </div>

          {/* Right: photo + overlapping timeline card — matches original w-[597px] */}
          <div className="relative w-full lg:w-[597px] shrink-0 pb-8 lg:pb-0">
            {/* Photo: fixed height matching original h-[424px] */}
            <div className="rounded-bl-[30px] rounded-tr-[30px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] h-[280px] sm:h-[360px] lg:h-[424px] w-full lg:w-[544px]">
              <img
                src={imgFemaleAthlete}
                alt="Athlete in action"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Timeline card: overlaps photo on the right, mid-height — original: left-[284.5px] top-[143.5px] */}
            <div
              className="absolute right-0 lg:right-[-12px] top-auto bottom-0 lg:bottom-auto lg:top-[143px] w-[220px] sm:w-[260px] lg:w-[292px] rounded-br-[30px] rounded-tl-[30px] border border-[#f3f4f6] drop-shadow-[0px_20px_6.25px_rgba(0,0,0,0.1)] px-[21px] py-[17px] flex flex-col gap-5"
              style={{
                background:
                  "linear-gradient(rgb(6,4,22) 0%, rgb(14,8,48) 100%)",
              }}
            >
              <p className="font-bold text-[#fff9ef] text-[16px] whitespace-nowrap">
                {"What's happening in Leeds"}
              </p>
              <div className="flex flex-col gap-4">
                {TIMELINE.map(({ month, label }) => (
                  <div key={month} className="flex items-center gap-3">
                    <span className="bg-white/8 border border-[rgba(253,215,125,0.35)] rounded-full px-[10px] py-[6px] font-bold text-[#fdce62] text-[13px] shrink-0 whitespace-nowrap">
                      {month}
                    </span>
                    <span className="font-normal text-[#e0d3c0] text-[13px] leading-[1.4] flex-1 min-w-0">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── WHO CAN CONTRIBUTE ──────────────────────────────────────────────────────
function ContributorSection({ onPilot }: { onPilot: (s?: string) => void }) {
  return (
    <section className="bg-[#f8fafc] w-full py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h2 className="font-extrabold text-[#0a0a14] text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.2] text-center mb-10">
          Who can become a Founding Contributor?
        </h2>
        <div
          className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="flex gap-3 min-w-max xl:min-w-0 xl:grid xl:grid-cols-6 xl:gap-4">
            {ROLE_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-[20px] overflow-hidden border border-[#e5e7eb] flex flex-col w-[190px] xl:w-auto shrink-0 xl:shrink"
              >
                <div className="relative h-[120px] shrink-0">
                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${card.gradient} to-transparent`}
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <p
                    className="font-bold text-[17px] leading-[22px] tracking-[-0.6px] mb-1"
                    style={{ color: card.accentColor }}
                  >
                    {card.title}
                  </p>
                  <p className="font-semibold text-[#475467] text-[12px] leading-[18px] mb-2">
                    {card.headline}
                  </p>
                  <p className="font-normal text-[#6a7282] text-[12px] leading-[18px] flex-1 mb-4">
                    {card.body}
                  </p>
                  <button
                    onClick={() => onPilot(card.stakeholder)}
                    className="w-full py-2 rounded-full text-white text-[12px] font-semibold hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: card.accentColor }}
                  >
                    Get involved &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── MOVEMENT / JOIN CTA ─────────────────────────────────────────────────────
function MovementSection({ onPilot }: { onPilot: () => void }) {
  return (
    <section className="relative w-full">
      <img
        src={imgFormBg}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[rgba(10,10,20,0.85)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center justify-center">
          {/* Left */}
          <div className="flex flex-col gap-8 max-w-[600px] w-full">
            <div>
              <h2 className="font-extrabold text-[clamp(2rem,5vw,3.5rem)] text-white leading-[1.1] mb-5">
                This isn&rsquo;t just a pilot.{" "}
                <span className="text-[#a78bfa]">It&rsquo;s a movement.</span>
              </h2>
              <p className="font-normal text-[#94a3b8] text-[clamp(1rem,2vw,1.25rem)] leading-[1.6]">
                Become one of the first 100 people helping shape the future of
                athlete sponsorship in Leeds.
              </p>
            </div>
            <button
              onClick={onPilot}
              className="self-start flex items-center gap-2 h-12 px-6 bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold text-[14px] rounded-full transition-colors shadow-[0px_10px_20px_rgba(124,58,237,0.3)]"
            >
              Join the Leeds 100
              <svg className="size-4" fill="none" viewBox="0 0 16 16">
                <path
                  d="M3.33 8H12.67M8 3.33L12.67 8L8 12.67"
                  stroke="white"
                  strokeLinecap="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>

          {/* Right: benefits card */}
          <div className="bg-[#f5f3ff] rounded-bl-[32px] rounded-tr-[32px] p-8 sm:p-12 max-w-[477px] w-full flex flex-col gap-8 shrink-0">
            <p className="font-bold text-[#0a0a14] text-[22px] sm:text-[24px] leading-[1.3]">
              As a <span className="text-[#7c3aed]">Founding Contributor</span>,
              you&rsquo;ll
            </p>
            <div className="flex flex-col gap-4">
              {BENEFITS.map((b) => (
                <div key={b} className="flex items-center gap-3">
                  <div className="bg-[#7c3aed] rounded-[10px] size-5 flex items-center justify-center shrink-0">
                    <svg className="size-3" fill="none" viewBox="0 0 12 12">
                      <path
                        d="M9.9996 3L4.50015 8.4996L2.0004 5.99978"
                        stroke="white"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <p className="font-medium text-[#1e293b] text-[14px] sm:text-[15px]">
                    {b}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export function LeedsPage() {
  const { openPilotModal } = usePilotModal()
  const [foundingContributors, setFoundingContributors] =
    useState<number | null>(null)

  useEffect(() => {
    fetchCommunitySummary()
      .then((summary) =>
        setFoundingContributors(summary.stats.foundingContributors),
      )
      .catch(() => setFoundingContributors(null))
  }, [])

  useSEO({
    title: "The Leeds 100 — Join the Pektus Pilot",
    description:
      "We're inviting athletes, clubs, businesses, universities and community organisations across Leeds to become Founding Contributors to the first Pektus Pilot.",
    keywords:
      "Leeds pilot, founding contributor, Pektus Leeds, impact sponsorship Leeds, sports pilot Leeds",
    canonical: "https://pektus.co.uk/leeds",
  })

  return (
    <div className="bg-[#0a0a14]">
      <HeroSection
        onPilot={() => openPilotModal()}
        foundingContributors={foundingContributors}
      />
      <WhyLeedsSection onPilot={() => openPilotModal()} />
      <ContributorSection onPilot={(s) => openPilotModal(s)} />
      <MovementSection onPilot={() => openPilotModal()} />
      <SharedCTA />
    </div>
  )
}
