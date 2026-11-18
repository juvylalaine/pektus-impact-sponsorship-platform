import { useState, useEffect } from "react"
import { X, ArrowRight, Shield, ChevronDown, Check } from "lucide-react"
import { SupportSuccessModal } from "./SupportSuccessModal"
import { projectId } from "/utils/supabase/info"
import { useAuth } from "../context/AuthContext"
import { ExperienceMode } from "../services/profiles"
import {
  CURRENCIES,
  formatDualCurrency,
  detectSponsorCurrency,
  setSponsorCurrency,
  convertToGBP,
} from "../utils/currency"

interface SupportModalProps {
  isOpen: boolean
  onClose: () => void
  athleteName: string
  athleteId?: string
  athleteSlug?: string
  athleteCurrencyCode?: string
  category?: string
  goal?: number
  raised?: number
  mode?: ExperienceMode
  athleteVerified?: boolean
}

const SUPPORT_CATEGORIES = [
  { name: "Equipment", goal: 100, raised: 40 },
  { name: "Travel", goal: 150, raised: 50 },
  { name: "Competition Fees", goal: 50, raised: 0 },
  { name: "Training & Nutrition", goal: 75, raised: 25 },
]

export function SupportModal({
  isOpen,
  onClose,
  athleteName,
  athleteId,
  athleteSlug,
  athleteCurrencyCode = "GBP",
  category: initialCategory,
  goal: initialGoal,
  raised: initialRaised,
  mode = "live",
  athleteVerified = false,
}: SupportModalProps) {
  const { user, session, openAuthModal } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory || "Equipment",
  )
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25)
  const [customAmount, setCustomAmount] = useState("")
  const [message, setMessage] = useState("")
  const [email, setEmail] = useState(user?.email || "")
  const [isCustom, setIsCustom] = useState(false)

  useEffect(() => {
    if (user?.email) setEmail(user.email)
  }, [user?.email])

  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sponsorCurrency, setSponsorCurrencyState] = useState<string>("USD")
  const [viewInGBP, setViewInGBP] = useState(false)

  useEffect(() => {
    const detected = detectSponsorCurrency()
    setSponsorCurrencyState(detected)
  }, [])

  const handleCurrencyChange = (newCurrency: string) => {
    setSponsorCurrencyState(newCurrency)
    setSponsorCurrency(newCurrency)
  }

  const isDemo = mode === "demo"

  const categoryData =
    SUPPORT_CATEGORIES.find((c) => c.name === selectedCategory) ||
    SUPPORT_CATEGORIES[0]
  const goal = initialGoal ?? categoryData.goal
  const raised = initialRaised ?? categoryData.raised
  const pct = Math.min(Math.round((raised / goal) * 100), 100)
  const remaining = Math.max(goal - raised, 0)

  const displayCurrency = viewInGBP ? "GBP" : sponsorCurrency
  const goalDisplay = formatDualCurrency(goal, displayCurrency)
  const raisedDisplay = formatDualCurrency(raised, displayCurrency)

  const presetAmounts = [10, 25, 50, 100]

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount)
    setIsCustom(false)
    setCustomAmount("")
  }

  const handleCustomClick = () => {
    setIsCustom(true)
    setSelectedAmount(null)
  }

  const handleCustomAmountChange = (value: string) => {
    const numValue = value.replace(/[^0-9]/g, "")
    setCustomAmount(numValue)
    if (numValue) setSelectedAmount(parseInt(numValue))
  }

  const handleSendSupport = async () => {
    if (!selectedAmount || !athleteId) {
      alert("Please select an amount")
      return
    }
    if (isDemo) {
      onClose()
      setShowSuccessModal(true)
      return
    }
    if (!user || !session) {
      localStorage.setItem(
        "pektus_pending_support",
        JSON.stringify({
          athlete_id: athleteId,
          athlete_name: athleteName,
          athlete_path: window.location.pathname,
          amount: selectedAmount,
          category: selectedCategory,
          message: message || null,
        }),
      )
      openAuthModal("support")
      return
    }

    if (!user.email_confirmed_at) {
      alert("Please verify your email address before expressing your support.")
      return
    }

    const resolvedEmail = user.email || email
    if (!resolvedEmail) {
      alert("Please enter your email address")
      return
    }
    setIsSubmitting(true)
    try {
      const supportData = {
        athlete_id: athleteId,
        sponsor_email: resolvedEmail,
        amount: selectedAmount,
        category: selectedCategory,
        message: message || null,
      }
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/support-interest`
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(supportData),
      })
      const responseText = await response.text()
      let result
      try {
        result = JSON.parse(responseText)
      } catch (e) {
        alert("Server error. Please check the console for details.")
        setIsSubmitting(false)
        return
      }
      if (!response.ok || !result.success) {
        alert(
          `Failed to submit support interest: ${result.error || "Unknown error"}`,
        )
        setIsSubmitting(false)
        return
      }
      onClose()
      setShowSuccessModal(true)
      setSelectedAmount(25)
      setCustomAmount("")
      setMessage("")
      setEmail("")
      setIsCustom(false)
    } catch (err) {
      alert(
        `Network error: ${
          err instanceof Error ? err.message : "Failed to connect to server"
        }`,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const finalAmount =
    isCustom && customAmount ? parseInt(customAmount) : selectedAmount
  const amountExceedsRemaining =
    finalAmount !== null && finalAmount > remaining && remaining > 0

  if (!isOpen && !showSuccessModal) return null

  // Initials avatar
  const initials = athleteName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <div className="bg-[#0d0d1f] border border-white/10 rounded-3xl max-w-md w-full relative shadow-[0_32px_80px_rgba(0,0,0,0.6)] max-h-[92vh] overflow-y-auto">
            {/* Header strip */}
            <div className="relative px-7 pt-7 pb-6 border-b border-white/8">
              {/* Ambient glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-32 bg-[#7c3aed]/20 rounded-full blur-3xl pointer-events-none" />

              <button
                onClick={onClose}
                disabled={isSubmitting}
                className="absolute top-6 right-6 size-8 rounded-full bg-white/8 hover:bg-white/14 flex items-center justify-center transition-colors z-10"
              >
                <X className="size-4 text-white/60" />
              </button>

              {/* Athlete identity */}
              <div className="flex items-center gap-4 mb-5 relative">
                <div className="size-12 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-indigo-600 flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-[15px]">
                    {initials}
                  </span>
                </div>
                <div>
                  <p className="text-white/40 text-[11px] font-semibold uppercase tracking-widest mb-0.5">
                    Supporting
                  </p>
                  <h2 className="text-white font-bold text-[20px] leading-tight">
                    {athleteName}
                  </h2>
                  {!isDemo && athleteVerified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold mt-1">
                      <Check className="size-3" />
                      Verified Athlete
                    </span>
                  )}
                </div>
              </div>

              {/* Category + currency row */}
              <div className="flex items-center justify-between gap-3 relative">
                <span className="px-3 py-1.5 rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/30 text-[#a78bfa] text-[12px] font-semibold">
                  {selectedCategory}
                </span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <select
                      value={sponsorCurrency}
                      onChange={(e) => handleCurrencyChange(e.target.value)}
                      className="h-8 pl-3 pr-7 rounded-lg bg-white/6 border border-white/10 text-white/70 text-[12px] font-medium appearance-none focus:outline-none focus:border-[#7c3aed]/50 cursor-pointer"
                    >
                      {Object.values(CURRENCIES).map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 size-3 text-white/40" />
                  </div>
                  {sponsorCurrency !== "GBP" && (
                    <button
                      onClick={() => setViewInGBP(!viewInGBP)}
                      className="h-8 px-3 rounded-lg bg-white/6 border border-white/10 text-white/50 text-[11px] font-medium hover:bg-white/10 transition-colors"
                    >
                      {viewInGBP ? "Local" : "GBP"}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Goal progress */}
            <div className="px-7 py-5 border-b border-white/8">
              <div className="flex items-end justify-between mb-2">
                <div>
                  <p className="text-white/40 text-[11px] font-medium uppercase tracking-wider mb-1">
                    Funding Goal
                  </p>
                  <p className="text-white font-extrabold text-[22px] leading-none">
                    {goalDisplay.primary}
                  </p>
                  {goalDisplay.secondary && (
                    <p className="text-white/30 text-[12px] mt-0.5">
                      {goalDisplay.secondary}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-[#a78bfa] font-bold text-[16px]">
                    {raisedDisplay.primary}
                  </p>
                  <p className="text-white/30 text-[11px]">funded so far</p>
                </div>
              </div>
              <div className="w-full h-2 bg-white/8 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#7c3aed] to-[#a78bfa] rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <p className="text-white/30 text-[11px]">
                  {pct}% of goal reached
                </p>
                {remaining > 0 && (
                  <p className="text-[#a78bfa] text-[11px] font-medium">
                    £{remaining} still needed
                  </p>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="px-7 py-6 space-y-5">
              {/* Amount presets */}
              <div>
                <p className="text-white/50 text-[11px] font-semibold uppercase tracking-widest mb-3">
                  Select Amount
                </p>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {presetAmounts.map((gbpAmount) => {
                    const display = formatDualCurrency(
                      gbpAmount,
                      displayCurrency,
                      { showApprox: false },
                    )
                    const active = selectedAmount === gbpAmount && !isCustom
                    const tooHigh = gbpAmount > remaining && remaining > 0
                    return (
                      <button
                        key={gbpAmount}
                        onClick={() => !tooHigh && handleAmountClick(gbpAmount)}
                        disabled={isSubmitting || tooHigh}
                        title={
                          tooHigh ? `Only £${remaining} remaining` : undefined
                        }
                        className={`py-3 rounded-xl border text-center transition-all ${
                          tooHigh
                            ? "bg-white/2 border-white/5 text-white/20 cursor-not-allowed"
                            : active
                              ? "bg-[#7c3aed] border-[#7c3aed] text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                              : "bg-white/4 border-white/8 text-white/70 hover:bg-white/8 hover:border-white/16"
                        }`}
                      >
                        <span className="block font-bold text-[14px]">
                          {display.primary}
                        </span>
                        {display.secondary && (
                          <span className="block text-[10px] opacity-60 mt-0.5">
                            {display.secondary}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
                <button
                  onClick={handleCustomClick}
                  disabled={isSubmitting}
                  className={`w-full py-2.5 rounded-xl border text-[13px] font-medium transition-all ${
                    isCustom
                      ? "bg-[#7c3aed]/15 border-[#7c3aed]/40 text-[#a78bfa]"
                      : "bg-white/4 border-white/8 text-white/50 hover:bg-white/8"
                  }`}
                >
                  Custom amount
                </button>

                {isCustom && (
                  <div className="mt-3 relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 text-[15px] font-medium">
                      {CURRENCIES[displayCurrency]?.symbol ?? "£"}
                    </span>
                    <input
                      type="text"
                      value={customAmount}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      placeholder="Enter amount"
                      disabled={isSubmitting}
                      className="w-full pl-9 pr-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder-white/30 text-[15px] focus:outline-none focus:border-[#7c3aed]/50 focus:bg-white/8 transition-all"
                    />
                    {displayCurrency !== "GBP" &&
                      customAmount &&
                      !amountExceedsRemaining && (
                        <p className="text-white/30 text-[11px] mt-1.5">
                          ≈ £
                          {convertToGBP(Number(customAmount), displayCurrency)}{" "}
                          GBP
                        </p>
                      )}
                    {amountExceedsRemaining && (
                      <p className="text-red-400 text-[11px] mt-1.5">
                        Maximum supported is £{remaining} (amount still needed
                        to reach goal)
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Message */}
              <div>
                <p className="text-white/50 text-[11px] font-semibold uppercase tracking-widest mb-2">
                  Message{" "}
                  <span className="text-white/20 normal-case font-normal">
                    (optional)
                  </span>
                </p>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a message to the athlete..."
                  disabled={isSubmitting}
                  className="w-full h-20 px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder-white/25 text-[13px] focus:outline-none focus:border-[#7c3aed]/50 focus:bg-white/8 resize-none transition-all"
                />
              </div>

              {/* Demo notice */}
              {isDemo && (
                <div className="p-4 bg-[#f5c518]/6 border border-[#f5c518]/20 rounded-xl">
                  <p className="text-[#f5c518]/80 text-[13px] leading-relaxed">
                    <span className="font-bold text-[#f5c518]">
                      Demo athlete.
                    </span>{" "}
                    Sign up as a sponsor to connect with real athletes making
                    community impact.
                  </p>
                </div>
              )}

              {/* Email (real athletes only) */}
              {!isDemo && (
                <div>
                  <p className="text-white/50 text-[11px] font-semibold uppercase tracking-widest mb-2">
                    Your Email
                  </p>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl bg-white/6 border border-white/10 text-white placeholder-white/25 text-[13px] focus:outline-none focus:border-[#7c3aed]/50 focus:bg-white/8 transition-all"
                  />
                </div>
              )}

              {/* CTA */}
              <button
                onClick={handleSendSupport}
                disabled={
                  !finalAmount ||
                  (!isDemo && !email) ||
                  isSubmitting ||
                  amountExceedsRemaining
                }
                className={`w-full py-4 rounded-2xl font-bold text-[15px] transition-all flex items-center justify-center gap-2 ${
                  finalAmount &&
                  (isDemo || email) &&
                  !isSubmitting &&
                  !amountExceedsRemaining
                    ? "bg-[#7c3aed] text-white hover:bg-[#6d28d9] shadow-[0_8px_32px_rgba(124,58,237,0.3)]"
                    : "bg-white/8 text-white/30 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="size-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Express Interest to Support
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>

              {/* Trust footer */}
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <Shield className="size-3.5 text-white/20" />
                <p className="text-white/25 text-[11px] text-center">
                  {isDemo
                    ? "Demo only — no account, email or support record will be created."
                    : "Payments aren't processed on Pektus yet — we'll connect you directly."}
                </p>
              </div>
              {sponsorCurrency !== "GBP" && (
                <p className="text-white/20 text-[10px] text-center -mt-3">
                  Exchange rates are approximate and may vary
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && athleteSlug && (
        <SupportSuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          athleteName={athleteName}
          athleteSlug={athleteSlug}
          amount={finalAmount || 0}
          category={selectedCategory}
          demo={isDemo}
        />
      )}
    </>
  )
}
