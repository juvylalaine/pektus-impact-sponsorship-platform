import { useNavigate } from "react-router"
import { useSEO } from "../utils/seo"
import {
  CheckCircle2,
  Users,
  Heart,
  Shield,
  Building2,
  ArrowRight,
  TrendingUp,
  Eye,
  Handshake,
} from "lucide-react"
import { SharedCTA } from "../components/SharedCTA"
import image_1790e553e876f5899caeb7480f932cbd01335917 from "figma:asset/1790e553e876f5899caeb7480f932cbd01335917.png"

const HERO_IMG =
  "https://images.unsplash.com/photo-1748111405983-d1b10316eb83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
const RUGBY_IMG =
  "https://images.unsplash.com/photo-1496224027003-38fc92be458c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const WHEEL_IMG =
  "https://images.unsplash.com/photo-1544221920-478f751f8835?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const YOUTH_IMG =
  "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const BASKET_IMG =
  "https://images.unsplash.com/photo-1513635625218-6956bc843133?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const RUN_IMG =
  "https://images.unsplash.com/photo-1590333748338-d629e4564ad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const MEDAL_IMG =
  "https://images.unsplash.com/photo-1774557936653-dffe1becaf0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"

const PILLARS = [
  {
    icon: Users,
    title: "Equity in Sport",
    color: "bg-indigo-600",
    accent: "border-indigo-500",
    body: "Expanding access for those overlooked by gender, income, geography, or visibility. Talent doesn't discriminate — opportunity should't either.",
  },
  {
    icon: Heart,
    title: "Athlete Wellbeing",
    color: "bg-purple-600",
    accent: "border-purple-500",
    body: "Prioritising sustainable training, recovery, safety, and long-term development over short-term hype or exposure.",
  },
  {
    icon: Shield,
    title: "Ethical Partnerships",
    color: "bg-pink-600",
    accent: "border-pink-500",
    body: "Every match is based on shared values and transparency. Responsible engagement — not just audience size.",
  },
  {
    icon: Building2,
    title: "Community Development",
    color: "bg-teal-600",
    accent: "border-teal-500",
    body: "Strengthening grassroots clubs and sport ecosystems that exist far beyond the reach of elite systems.",
  },
]

const METRICS = [
  {
    category: "Access",
    icon: TrendingUp,
    color: "text-indigo-400",
    items: [
      "Number of athlete applications received",
      "Number of teams & clubs represented",
      "Number of sports included",
    ],
  },
  {
    category: "Opportunity",
    icon: Handshake,
    color: "text-purple-400",
    items: [
      "Number of sponsor registrations",
      "Number of introductions facilitated",
      "Number of sponsorship discussions initiated",
    ],
  },
  {
    category: "Equity",
    icon: Users,
    color: "text-pink-400",
    items: [
      "Percentage of women athletes supported",
      "Number of grassroots athletes reached",
      "Underrepresented regions included",
    ],
  },
  {
    category: "Athlete Wellbeing",
    icon: Heart,
    color: "text-teal-400",
    items: [
      "Support types funded (kit, travel, services)",
      "Self-reported reduction in financial barriers",
    ],
  },
  {
    category: "Transparency",
    icon: Eye,
    color: "text-yellow-400",
    items: [
      "Agreements with clear terms & consent",
      "Sponsor & athlete satisfaction scores",
    ],
  },
]

const SPONSOR_TYPES = [
  {
    title: "Direct Sponsorship",
    icon: "💰",
    body: "Supports training, competition, or development costs directly — the most immediate form of athlete impact.",
  },
  {
    title: "In-Kind Support",
    icon: "👟",
    body: "Kit, footwear, nutrition, technology, or equipment that removes daily barriers athletes face.",
  },
  {
    title: "Services Sponsorship",
    icon: "🏥",
    body: "Physio, strength coaching, mental performance, or recovery services for long-term athlete development.",
  },
]

export function ImpactPage() {
  const navigate = useNavigate()
  useSEO({
    title: "Impact & UN SDGs — Measuring What Matters",
    description:
      "Every Pektus sponsorship is aligned to the UN Sustainable Development Goals. See how we measure real-world impact across 9 impact areas including youth development, equity, and community health.",
    keywords:
      "sports impact, UN SDGs, sustainable development goals, social impact sponsorship, community sport impact, athlete development impact",
    canonical: "https://pektus.co.uk/impact",
  })

  const goWithScroll = (to: string, scrollId?: string) => {
    navigate(to)
    setTimeout(() => {
      if (scrollId) {
        document
          .getElementById(scrollId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    }, 100)
  }

  return (
    <div className="min-h-screen bg-[#0a0a14]">
      {/* ── HERO ── */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-14 md:pt-16">
        <img
          src={HERO_IMG}
          alt="Community sport"
          fetchpriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14]/80 via-[#0a0a14]/60 to-[#0a0a14]/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/80 text-xs sm:text-sm font-semibold mb-6 uppercase tracking-widest">
            Our Impact
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-none mb-6 tracking-tight uppercase">
            Impact That Moves
            <br />
            <span className="text-[#f5c518]">With Athletes</span>
          </h1>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Pektus is building a fairer sponsorship ecosystem — connecting
            underserved and emerging athletes with ethical sponsors who value
            equity, wellbeing, and measurable community outcomes.
          </p>
          <p className="mt-5 text-white/30 text-xs italic">
            Early-access pilot. Impact metrics will be published as the platform
            scales.
          </p>
        </div>
      </section>

      {/* ── IMPACT PILLARS ── */}
      <section className="py-16 sm:py-24 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-3">
              Our Commitments
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Our Impact Pillars
            </h2>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
              Four non-negotiables that shape every decision we make.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PILLARS.map(({ icon: Icon, title, color, accent, body }) => (
              <div
                key={title}
                className={`group relative bg-white/5 hover:bg-white/10 rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-white/20 transition-all`}
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                  {title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE MEAN BY "UNDERSERVED" ── */}
      <section className="py-16 sm:py-24 bg-[#0f0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4">
                Defining Our Mission
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Who We Mean by
                <br />
                <span className="text-indigo-400">"Underserved"</span>
              </h2>
              <p className="text-white/60 mb-8 leading-relaxed text-base sm:text-lg">
                <strong className="text-white">
                  Underserved doesn't mean "less talented."
                </strong>
                <br />
                It often means "less visible" or "less resourced."
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Women's and girls' sport",
                  "Grassroots and community-level athletes",
                  "Athletes without consistent funding or kit support",
                  "Disabled and para-sport athletes",
                  "Migrant or minority communities",
                  "Athletes in emerging sports or developing regions",
                  "Students balancing sport with work or study",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#f5c518] mt-0.5 shrink-0" />
                    <span className="text-white/75 text-sm sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-indigo-300 text-sm font-semibold italic border-l-2 border-indigo-500 pl-4">
                "Pektus is focused on identifying ethical opportunities for
                athletes with real potential and real need."
              </p>
            </div>

            {/* 2×2 photo grid — fixed heights, no cropping */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { src: RUGBY_IMG, alt: "Female rugby player" },
                { src: WHEEL_IMG, alt: "Para athlete" },
                { src: YOUTH_IMG, alt: "Youth football" },
                { src: BASKET_IMG, alt: "Basketball team" },
              ].map(({ src, alt }) => (
                <div
                  key={alt}
                  className="relative rounded-2xl overflow-hidden aspect-square"
                >
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-indigo-900/20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRANSPARENCY & ACCOUNTABILITY ── */}
      <section className="py-16 sm:py-20 bg-[#0a0a14]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-3">
            How We Operate
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Transparency &amp; Accountability
          </h2>
          <p className="text-white/50 text-base sm:text-lg mb-10 sm:mb-12 max-w-2xl mx-auto">
            Pektus is committed to building trust in sponsorship — supporting
            responsible practices with clear expectations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              "Clear sponsor-to-athlete expectations",
              "Consent-led storytelling and publicity",
              "Fair and respectful communication standards",
            ].map((item) => (
              <div
                key={item}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-3 text-left hover:bg-white/8 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#f5c518] mt-0.5 shrink-0" />
                <p className="text-white/80 font-medium text-sm sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UN SDGs ── */}
      <section className="py-16 sm:py-20 bg-[#0f0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-3">
              Global Alignment
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              UN Sustainable Development Goals
            </h2>
            <p className="text-white/50 text-base max-w-3xl mx-auto leading-relaxed">
              Pektus aligns sponsorship with real-world outcomes through
              sport-led impact — turning support into measurable social change
              without compromising athlete wellbeing or fairness.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10">
            <img
              src={image_1790e553e876f5899caeb7480f932cbd01335917}
              alt="UN Sustainable Development Goals"
              loading="lazy"
              className="w-full object-contain aspect-[16/5]"
            />
          </div>
          <p className="text-center text-white/30 text-xs mt-4">
            Pektus prioritises sponsorship models supporting athlete development
            while strengthening community sport ecosystems.
          </p>
        </div>
      </section>

      {/* ── WHAT WE MEASURE ── */}
      <section className="py-16 sm:py-24 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-3">
              Impact Metrics
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              What We Measure
            </h2>
            <p className="text-indigo-300 text-base sm:text-xl font-semibold">
              We track outcomes that matter — beyond impressions and popularity.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {METRICS.map(({ category, icon: Icon, color, items }) => (
              <div
                key={category}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 hover:bg-white/8 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className={`w-5 h-5 ${color}`} />
                  <h3
                    className={`text-xs font-bold uppercase tracking-widest ${color}`}
                  >
                    {category}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-white/60"
                    >
                      <span className="text-white/30 mt-0.5 shrink-0">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-xs mt-8 italic">
            Pilot metrics will be published once baseline data is established.
          </p>
        </div>
      </section>

      {/* ── HOW SPONSORS CREATE IMPACT ── */}
      <section className="py-16 sm:py-24 bg-[#0f0f1e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-3">
              For Sponsors
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              How Sponsors Create Ethical Impact
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mb-10 sm:mb-12">
            {SPONSOR_TYPES.map(({ title, icon, body }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 hover:border-indigo-500/30 transition-all"
              >
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            {/* ── GIVE SUPPORT BUTTON 
            <button
              onClick={() => goWithScroll('/sponsor', 'sponsor-signup-section')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold text-base shadow-xl shadow-indigo-900/40 transition-all hover:scale-105"
            >
              I want to give support
              <ArrowRight className="w-5 h-5" />
            </button>
            ── */}
          </div>
        </div>
      </section>

      {/* ── IMPACT STORIES ── */}
      <section className="py-16 sm:py-24 bg-[#0a0a14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-3">
              Coming Soon
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              Impact Stories
            </h2>
            <p className="text-white/40 text-sm italic">
              Stories will be published with athlete consent and sponsor
              transparency.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {[
              { label: "Athlete Story #1", img: RUN_IMG },
              { label: "Sponsor Story #1", img: MEDAL_IMG },
              { label: "Team Story #1", img: RUGBY_IMG },
            ].map(({ label, img }) => (
              <div
                key={label}
                className="rounded-2xl overflow-hidden border border-white/10"
              >
                <div className="relative aspect-video">
                  <img
                    src={img}
                    alt={label}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-40 grayscale"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-xs font-bold text-white/70 uppercase tracking-widest border border-white/20">
                      Coming Soon
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-white/5">
                  <p className="font-bold text-white/70 text-sm">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SharedCTA />
    </div>
  )
}
