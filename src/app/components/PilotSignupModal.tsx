import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router"
import {
  X,
  ChevronDown,
  Check,
  Lock,
  Sparkles,
  Sliders,
  Shield,
  Globe,
  Clipboard,
  Users,
  Mail,
  Heart,
  Home,
  Star,
  DollarSign,
  UserX,
} from "lucide-react"
import image_Pektus_Logo from "@/imports/Pektus_Logo_Gradient-1.png"
import { projectId, publicAnonKey } from "/utils/supabase/info"

// ── Constants ──────────────────────────────────────────────────────────────────

const STAKEHOLDERS = [
  {
    id: "Athlete",
    label: "Athlete",
    sub: "Seeking opportunities and sponsorship",
  },
  {
    id: "Club / Team",
    label: "Club / Team",
    sub: "Supporting athletes and communities",
  },
  {
    id: "Sports Professional",
    label: "Sports Professional",
    sub: "Coach, official or sport practitioner",
  },
  {
    id: "Organisation / Foundation",
    label: "Organisation / Foundation",
    sub: "Education, charity and sport organisations",
  },
  {
    id: "Sponsor / Business",
    label: "Sponsor / Business",
    sub: "Funding athletes and creating impact",
  },
  {
    id: "Community & Supporters",
    label: "Community & Supporters",
    sub: "Parents, volunteers, mentors and supporters",
  },
]

const STAKEHOLDER_ROLES: Record<string, string[]> = {
  Athlete: [
    "Athlete",
    "Student Athlete",
    "Independent Athlete",
    "Para Athlete",
    "Semi-Professional Athlete",
    "Professional Athlete",
    "Masters Athlete",
    "Other",
  ],
  "Club / Team": [
    "Club Manager",
    "Head Coach",
    "Team Manager",
    "Club Founder",
    "Club Director",
    "Academy Director",
    "Club Administrator",
    "Committee Member",
    "Volunteer Coordinator",
    "Other",
  ],
  "Sports Professional": [
    "Coach",
    "Assistant Coach",
    "Referee",
    "Match Official",
    "Strength & Conditioning Coach",
    "Physiotherapist",
    "Sports Psychologist",
    "Sports Nutritionist",
    "Performance Analyst",
    "Sport Scientist",
    "Athlete Agent",
    "Scout",
    "Event Organiser",
    "Sports Administrator",
    "Other",
  ],
  "Sponsor / Business": [
    "Founder",
    "Business Owner",
    "CEO / Director",
    "CSR Manager",
    "ESG Manager",
    "Marketing Manager",
    "Brand Manager",
    "Partnerships Manager",
    "Innovation Manager",
    "HR / People Team",
    "Investor",
    "Other",
  ],
  "Organisation / Foundation": [
    "Researcher",
    "Lecturer",
    "Professor",
    "Teacher",
    "Programme Manager",
    "University Staff",
    "School Administrator",
    "Foundation Staff",
    "Charity Staff",
    "Trustee",
    "National Governing Body Staff",
    "Local Authority Officer",
    "Other",
  ],
  "Community & Supporters": [
    "Volunteer",
    "Mentor",
    "Parent / Guardian",
    "Supporter",
    "Donor",
    "Community Leader",
    "Research Collaborator",
    "Student",
    "Alumni",
    "Advocate",
    "Other",
  ],
}

const INVOLVEMENT_OPTIONS = [
  { emoji: "💰", label: "Find funding" },
  { emoji: "🤝", label: "Support athletes" },
  { emoji: "🔗", label: "Build partnerships" },
  { emoji: "📊", label: "Conduct research" },
  { emoji: "✋", label: "Volunteer" },
  { emoji: "👥", label: "Mentor" },
  { emoji: "📈", label: "Showcase impact" },
  { emoji: "ℹ️", label: "Learn more" },
  { emoji: "···", label: "Other" },
]

const LEFT_BENEFITS = [
  {
    Icon: Sparkles,
    title: "Be a Founding Participant",
    sub: "Secure early status, earn foundation rewards, and shape core features.",
  },
  {
    Icon: Sliders,
    title: "Shape Real Impact",
    sub: "Guide the governance models that secure long-term value for sports.",
  },
  {
    Icon: Shield,
    title: "Built on Trust",
    sub: "Data protection, safety-first protocols, and strict compliance.",
  },
  {
    Icon: Globe,
    title: "Start Local, Scale Global",
    sub: "Begin in regional hubs before launching international campaigns.",
  },
]

// ── Role Dropdown ──────────────────────────────────────────────────────────────

function RoleDropdown({
  options,
  value,
  onChange,
  error,
  disabled,
}: {
  options: string[]
  value: string
  onChange: (v: string) => void
  error?: string
  disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 bg-[#f8fafc] rounded-xl border text-left text-sm h-[42px] transition-all outline-none
          ${
            error
              ? "border-red-400 bg-red-50"
              : open
                ? "border-indigo-500 ring-2 ring-indigo-100"
                : "border-[#e2e8f0]"
          }
          ${
            disabled
              ? "opacity-50 cursor-not-allowed"
              : "cursor-pointer hover:border-indigo-300"
          }`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={value ? "text-gray-900" : "text-[#94a3b8]"}>
          {value ||
            (disabled ? "Select a stakeholder first" : "Select your role")}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#475569] transition-transform duration-200 shrink-0 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {open && (
        <ul
          role="listbox"
          className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl max-h-52 overflow-y-auto"
        >
          {options.map((opt) => (
            <li
              key={opt}
              role="option"
              aria-selected={value === opt}
              onClick={() => {
                onChange(opt)
                setOpen(false)
              }}
              className={`px-3.5 cursor-pointer text-sm transition-colors flex items-center min-h-[44px]
                ${
                  value === opt
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                }
                ${
                  opt === "Other" ? "border-t border-gray-100 font-medium" : ""
                }`}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// ── Success Screen ─────────────────────────────────────────────────────────────

const CONFETTI = [
  {
    color: "bg-purple-500",
    w: "w-2.5",
    h: "h-4",
    pos: "-left-20 top-3",
    rot: "rotate-[15deg]",
  },
  {
    color: "bg-amber-400",
    w: "w-2",
    h: "h-2",
    pos: "-left-14 -top-4",
    rot: "rotate-45",
  },
  {
    color: "bg-emerald-500",
    w: "w-3",
    h: "h-5",
    pos: "-left-6 -top-10",
    rot: "-rotate-[30deg]",
  },
  {
    color: "bg-cyan-500",
    w: "w-2.5",
    h: "h-2.5",
    pos: "-left-16 top-8",
    rot: "rotate-[60deg]",
  },
  {
    color: "bg-pink-500",
    w: "w-3",
    h: "h-4",
    pos: "-left-8 top-14",
    rot: "-rotate-[15deg]",
  },
  {
    color: "bg-cyan-500",
    w: "w-2.5",
    h: "h-2.5",
    pos: "right-[-52px] top-2",
    rot: "-rotate-[20deg]",
  },
  {
    color: "bg-pink-500",
    w: "w-3",
    h: "h-4",
    pos: "right-[-36px] -top-8",
    rot: "rotate-[35deg]",
  },
  {
    color: "bg-amber-400",
    w: "w-2",
    h: "h-2",
    pos: "right-[-24px] -top-12",
    rot: "-rotate-45",
  },
  {
    color: "bg-purple-500",
    w: "w-2.5",
    h: "h-4",
    pos: "right-[-44px] top-10",
    rot: "rotate-[12deg]",
  },
  {
    color: "bg-emerald-500",
    w: "w-2",
    h: "h-2",
    pos: "right-[-18px] top-14",
    rot: "rotate-[50deg]",
  },
]

const SUCCESS_STEPS = [
  {
    Icon: Clipboard,
    step: "STEP 1",
    title: "Application received",
    sub: "We've safely received your details.",
  },
  {
    Icon: Users,
    step: "STEP 2",
    title: "Review",
    sub: "We'll review your submission to understand how you'd like to participate.",
  },
  {
    Icon: Mail,
    step: "STEP 3",
    title: "Welcome email",
    sub: "You'll receive an email with next steps and ways to get involved.",
  },
]

function SuccessScreen({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()

  return (
    <div className="relative bg-white rounded-3xl max-w-lg w-full mx-4 p-8 sm:p-10 flex flex-col items-center gap-6 text-center shadow-2xl border border-gray-100 max-h-[92vh] overflow-y-auto">
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
      >
        <X className="w-4 h-4 text-gray-500" />
      </button>

      {/* Celebration */}
      <div className="relative flex items-center justify-center h-28 mt-4">
        {CONFETTI.map((c, i) => (
          <div key={i} className={`absolute ${c.pos}`}>
            <div className={c.rot}>
              <div className={`${c.color} ${c.w} ${c.h} rounded-[2px]`} />
            </div>
          </div>
        ))}
        <div className="w-20 h-20 rounded-[42px] bg-indigo-600 flex items-center justify-center shadow-[0_8px_20px_rgba(79,70,229,0.3)]">
          <Check className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-3">
        <h3 className="text-2xl font-bold text-gray-900">
          Welcome to the Pektus Pilot! 🎉
        </h3>
        <p className="text-[#4b5563] text-[15px] leading-relaxed">
          You're officially one of the first people helping shape the future of{" "}
          <strong className="text-indigo-600">
            sustainable sports sponsorship
          </strong>
          .
        </p>
      </div>

      {/* Status card */}
      <div className="w-full bg-[#f5f3ff] border border-gray-200 rounded-2xl p-5 flex gap-4 items-start text-left">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
          <Mail className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm leading-snug">
            We've received your application and will review it shortly.
          </p>
          <p className="text-gray-500 text-[13px] mt-1 leading-relaxed">
            Our team will reach out via email with next steps, timelines, and
            opportunities to get involved.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full flex items-center gap-4">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-indigo-600 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
          What Happens Next?
        </span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Steps */}
      <div className="w-full grid grid-cols-3 gap-3">
        {SUCCESS_STEPS.map(({ Icon, step, title, sub }) => (
          <div
            key={step}
            className="flex flex-col items-center gap-2.5 text-center"
          >
            <div className="w-10 h-10 rounded-[20px] bg-indigo-600 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="bg-indigo-100 rounded px-2 py-0.5 inline-block mb-1">
                <span className="text-indigo-600 text-[10px] font-bold uppercase tracking-wide">
                  {step}
                </span>
              </div>
              <p className="font-bold text-gray-900 text-[13px] leading-snug mb-1">
                {title}
              </p>
              <p className="text-gray-500 text-[11px] leading-relaxed">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom banner */}
      <div className="w-full bg-[#f5f3ff] border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-[20px] bg-violet-100 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-sm font-semibold text-gray-900 text-left leading-snug">
            Thank you for believing that{" "}
            <strong className="text-indigo-600">
              talent deserves opportunity.
            </strong>
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => {
              onClose()
              navigate("/")
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[13px] font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            Home
          </button>
          <a
            href="https://www.linkedin.com/company/pektus"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-indigo-500 text-indigo-600 hover:bg-indigo-50 rounded-lg text-[13px] font-semibold transition-colors"
          >
            <Star className="w-4 h-4" />
            Follow
          </a>
        </div>
      </div>

      {/* Security */}
      <div className="flex items-center gap-2 text-gray-400">
        <Lock className="w-3.5 h-3.5 shrink-0" />
        <p className="text-xs">
          Your information is secure and will only be used for Pektus pilot
          communications.
        </p>
      </div>
    </div>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────────

interface Props {
  initialStakeholder?: string
  onClose: () => void
}

export function PilotSignupModal({ initialStakeholder = "", onClose }: Props) {
  const [step, setStep] = useState<"form" | "success">("form")
  const [stakeholder, setStakeholder] = useState(initialStakeholder)
  const [role, setRole] = useState("")
  const [roleOther, setRoleOther] = useState("")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [linkedinWebsite, setLinkedinWebsite] = useState("")
  const [location, setLocation] = useState("")
  const [otherLocation, setOtherLocation] = useState("")
  const [sports, setSports] = useState("")
  const [involvement, setInvolvement] = useState<string[]>([])
  const [agreeToUpdates, setAgreeToUpdates] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  // Reset role when stakeholder changes
  useEffect(() => {
    setRole("")
    setRoleOther("")
  }, [stakeholder])

  const roleOptions = stakeholder ? (STAKEHOLDER_ROLES[stakeholder] ?? []) : []

  const toggleInvolvement = (label: string) => {
    setInvolvement((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    )
  }

  const validate = (): Record<string, string> => {
    const errs: Record<string, string> = {}
    if (!stakeholder) errs.stakeholder = "Please select who you are"
    if (!role) errs.role = "Please select your role"
    if (role === "Other" && !roleOther.trim())
      errs.role_other = "Please specify your role"
    if (!fullName.trim()) errs.full_name = "Full name is required"
    if (!email.trim()) errs.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Please enter a valid email"
    if (!location) errs.location = "Please enter your location"
    if (location === "custom" && !otherLocation.trim())
      errs.location = "Please enter your location"
    return errs
  }

  const handleSubmit = async () => {
    setSubmitted(true)
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setIsSubmitting(true)
    try {
      const effectiveRole =
        role === "Other" ? roleOther.trim() || "Other" : role
      const effectiveLocation =
        location === "custom" ? otherLocation.trim() : location
      const res = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/pilot-signups`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            full_name: fullName.trim(),
            email: email.trim().toLowerCase(),
            stakeholder,
            role: effectiveRole,
            role_other: role === "Other" ? roleOther.trim() : null,
            linkedin_website: linkedinWebsite.trim() || null,
            location: effectiveLocation,
            sports: sports.trim() || null,
            involvement,
            agree_to_updates: agreeToUpdates,
          }),
        },
      )
      const result = await res.json()
      if (result.success) {
        setStep("success")
      } else {
        setErrors({
          submit: result.error || "Something went wrong. Please try again.",
        })
      }
    } catch {
      setErrors({ submit: "Network error. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass = (field: string) =>
    `w-full px-3.5 py-2.5 bg-[#f8fafc] rounded-xl border text-sm h-[42px] transition-all outline-none
     ${
       submitted && errors[field]
         ? "border-red-400 bg-red-50 focus:border-red-400"
         : "border-[#e2e8f0] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
     }`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {step === "success" ? (
        <SuccessScreen onClose={onClose} />
      ) : (
        <div className="max-w-[980px] w-full max-h-[92vh] flex overflow-hidden rounded-3xl shadow-2xl">
          {/* ── LEFT PANEL ── */}
          <div className="hidden md:flex flex-col w-[300px] shrink-0 bg-gradient-to-b from-[#1e0e40] via-[#2d1260] to-[#4c1d95] p-7 justify-between">
            <div className="flex flex-col gap-6">
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <img
                  src={image_Pektus_Logo}
                  alt="Pektus"
                  className="w-8 h-8 rounded-tr-[6px] rounded-bl-[6px]"
                />
                <span className="text-white/90 font-extrabold text-sm tracking-widest uppercase">
                  PEKTUS
                </span>
              </div>

              {/* Headline + body */}
              <div className="flex flex-col gap-2.5">
                <h2 className="text-white text-[22px] font-bold leading-[1.25]">
                  Help shape the future of fair sponsorship.
                </h2>
                <p className="text-white/60 text-[12.5px] leading-relaxed">
                  You're joining more than an early-access list.
                </p>
                <p className="text-white/60 text-[12.5px] leading-relaxed">
                  You'll become part of a research-led community helping design
                  a fairer, more transparent sponsorship ecosystem for athletes
                  and the organisations that support them.
                </p>
                <p className="text-white/80 text-[12.5px] font-semibold mt-1">
                  As a Founding Pilot Member, you'll:
                </p>
              </div>

              {/* Benefits */}
              <div className="flex flex-col gap-3">
                {[
                  { Icon: Sparkles, label: "Help shape future features" },
                  {
                    Icon: Sliders,
                    label: "Receive pilot updates and early access",
                  },
                  { Icon: Clipboard, label: "Contribute to ongoing research" },
                  {
                    Icon: Users,
                    label:
                      "Connect with people who believe talent deserves opportunity",
                  },
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-[8px] bg-white/10 flex items-center justify-center shrink-0">
                      <Icon className="w-[13px] h-[13px] text-violet-300" />
                    </div>
                    <p className="text-white/80 text-[12.5px] font-medium leading-snug">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy box */}
            <div
              className="mt-5 rounded-xl p-3.5 flex flex-col gap-1.5"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <div className="flex items-center gap-2">
                <Lock className="w-3 h-3 text-violet-300 shrink-0" />
                <p className="text-white/90 text-[12px] font-semibold">
                  Your privacy matters.
                </p>
              </div>
              <p className="text-white/50 text-[11px] leading-relaxed">
                Your information is only used to contact you about the Pektus
                Pilot and related research. We never sell or share your data
                without your permission.
              </p>
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="flex-1 bg-white overflow-y-auto">
            <div className="p-8 sm:p-10 flex flex-col gap-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[#0f172a] text-2xl font-bold">
                    Join the Pektus Pilot
                  </h3>
                  <p className="text-[#475569] text-sm mt-1 leading-relaxed">
                    Tell us a little about yourself so we can connect you with
                    the right pilot track.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-[#f8fafc] flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0 mt-0.5"
                >
                  <X className="w-3.5 h-3.5 text-[#475569]" />
                </button>
              </div>

              {/* Stakeholder Grid */}
              <div>
                <p className="text-[#475569] text-[11px] font-bold uppercase tracking-widest mb-3">
                  Who best describes you?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-4">
                  {STAKEHOLDERS.map(({ id, label, sub }) => {
                    const selected = stakeholder === id
                    return (
                      <label
                        key={id}
                        className="flex items-start gap-2.5 py-2 cursor-pointer group"
                      >
                        <div className="relative mt-[3px] shrink-0">
                          <div
                            className={`w-[16px] h-[16px] rounded-full border-[1.5px] flex items-center justify-center transition-all
                            ${
                              selected
                                ? "border-indigo-500 bg-white"
                                : "border-[#cbd5e1] bg-white group-hover:border-indigo-300"
                            }`}
                          >
                            {selected && (
                              <div className="w-[7px] h-[7px] rounded-full bg-indigo-600" />
                            )}
                          </div>
                          <input
                            type="radio"
                            name="stakeholder"
                            value={id}
                            checked={selected}
                            onChange={() => setStakeholder(id)}
                            className="sr-only"
                          />
                        </div>
                        <div>
                          <p
                            className={`text-[13px] font-semibold leading-snug ${
                              selected
                                ? "text-indigo-700"
                                : "text-[#0f172a] group-hover:text-indigo-600"
                            }`}
                          >
                            {label}
                          </p>
                          <p
                            className={`text-[11px] leading-snug mt-0.5 ${
                              selected ? "text-indigo-400" : "text-[#94a3b8]"
                            }`}
                          >
                            {sub}
                          </p>
                        </div>
                      </label>
                    )
                  })}
                </div>
                {submitted && errors.stakeholder && (
                  <p className="text-red-500 text-xs mt-1.5">
                    {errors.stakeholder}
                  </p>
                )}
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex gap-0.5 text-[12px] font-semibold text-[#0f172a]">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className={fieldClass("full_name")}
                  />
                  {submitted && errors.full_name && (
                    <p className="text-red-500 text-xs">{errors.full_name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex gap-0.5 text-[12px] font-semibold text-[#0f172a]">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sarah@example.com"
                    className={fieldClass("email")}
                  />
                  {submitted && errors.email && (
                    <p className="text-red-500 text-xs">{errors.email}</p>
                  )}
                </div>

                {/* Role Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex gap-0.5 text-[12px] font-semibold text-[#0f172a]">
                    Your Role <span className="text-red-500">*</span>
                  </label>
                  <RoleDropdown
                    options={roleOptions}
                    value={role}
                    onChange={setRole}
                    error={submitted ? errors.role : undefined}
                    disabled={!stakeholder}
                  />
                  {role === "Other" && (
                    <div className="mt-2">
                      <input
                        type="text"
                        value={roleOther}
                        onChange={(e) => setRoleOther(e.target.value)}
                        placeholder="Please specify your role"
                        className={fieldClass("role_other")}
                      />
                      {submitted && errors.role_other && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.role_other}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* LinkedIn/Website */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#0f172a]">
                    LinkedIn / Website / Club Profile{" "}
                    <span className="text-gray-400 font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    type="url"
                    value={linkedinWebsite}
                    onChange={(e) => setLinkedinWebsite(e.target.value)}
                    placeholder="e.g. https://club.co.uk"
                    className="w-full px-3.5 py-2.5 bg-[#f8fafc] rounded-xl border border-[#e2e8f0] text-sm h-[42px] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                  />
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="flex gap-0.5 text-[12px] font-semibold text-[#0f172a]">
                      Where are you based?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer select-none">
                      <div className="relative size-[14px] shrink-0">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={location === "Leeds, West Yorkshire"}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setLocation("Leeds, West Yorkshire")
                              setOtherLocation("")
                            } else {
                              setLocation("")
                            }
                          }}
                        />
                        <div className="absolute inset-0 rounded-[2px] border border-[#999] bg-white peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-colors" />
                        <Check className="absolute inset-0 m-auto w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                      </div>
                      <span className="text-[12px] font-semibold text-[#0f172a]">
                        Leeds
                      </span>
                    </label>
                  </div>
                  {location !== "Leeds, West Yorkshire" && (
                    <input
                      type="text"
                      value={otherLocation}
                      onChange={(e) => {
                        setOtherLocation(e.target.value)
                        setLocation(e.target.value ? "custom" : "")
                      }}
                      placeholder="Enter your location"
                      className={`w-full px-3.5 py-2.5 bg-[#f8fafc] rounded-[14px] border text-sm h-[42px] outline-none transition-all
                        ${
                          submitted && errors.location
                            ? "border-red-400 bg-red-50"
                            : "border-[#e2e8f0] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        }`}
                    />
                  )}
                  {submitted && errors.location && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Sports */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-semibold text-[#0f172a]">
                    What sport/s are you most involved in?{" "}
                    <span className="text-gray-400 font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    type="text"
                    value={sports}
                    onChange={(e) => setSports(e.target.value)}
                    placeholder="e.g. Athletics, Rugby"
                    className="w-full px-3.5 py-2.5 bg-[#f8fafc] rounded-xl border border-[#e2e8f0] text-sm h-[42px] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                  />
                </div>
              </div>

              {/* Involvement Pills */}
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <p className="text-[12px] font-semibold text-[#0f172a]">
                    How would you like to get involved?
                  </p>
                  <p className="text-[12px] text-[#94a3b8]">
                    (Select all that apply)
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {INVOLVEMENT_OPTIONS.map(({ emoji, label }) => {
                    const sel = involvement.includes(label)
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => toggleInvolvement(label)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium border transition-all
                          ${
                            sel
                              ? "bg-gradient-to-r from-[#492581] to-[#2c277f] text-white border-transparent shadow-md shadow-purple-900/20"
                              : "bg-white text-[#334155] border-[#e2e8f0] hover:border-indigo-300 hover:text-indigo-700"
                          }`}
                      >
                        <span role="img" aria-hidden>
                          {emoji}
                        </span>
                        <span>{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Agree checkbox */}
              <label className="flex items-start gap-2.5 cursor-pointer">
                <div
                  onClick={() => setAgreeToUpdates(!agreeToUpdates)}
                  className={`w-4 h-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-all cursor-pointer
                    ${
                      agreeToUpdates
                        ? "bg-indigo-600 border-indigo-600"
                        : "bg-white border-[#cbd5e1]"
                    }`}
                >
                  {agreeToUpdates && (
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  )}
                </div>
                <p className="text-[#475569] text-[13px] leading-relaxed">
                  I agree to receive updates about the pilot and Pektus impact
                  research.
                </p>
              </label>

              {/* Submit */}
              <div className="flex flex-col gap-3">
                {errors.submit && (
                  <p className="text-red-500 text-sm text-center bg-red-50 rounded-xl px-4 py-2">
                    {errors.submit}
                  </p>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full h-12 bg-gradient-to-r from-[#492581] to-[#2c277f] text-white rounded-full font-semibold text-[15px] transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-purple-900/20"
                >
                  {isSubmitting ? "Submitting..." : "Join the Pilot →"}
                </button>
                <p className="text-[#475569] text-[11px] text-center leading-relaxed">
                  By joining, you agree to our{" "}
                  <a
                    href="/legal#privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 underline"
                  >
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a
                    href="/legal#terms-of-use"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 underline"
                  >
                    Terms of Use
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
