import image_Pektus_Logo_Gradient from "@/imports/Pektus_Logo_Gradient.png"
import { useNavigate } from "react-router"
import { useState } from "react"
import { Instagram, Linkedin, CheckCircle, Loader } from "lucide-react"
import { projectId, publicAnonKey } from "/utils/supabase/info"

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2`

export function Footer() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [status, setStatus] =
    useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const goTop = (to: string) => {
    navigate(to)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const goLegal = (hash: string) => {
    navigate(`/legal#${hash}`)
    setTimeout(() => {
      document
        .getElementById(hash)
        ?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  const handleSubscribe = async () => {
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.")
      setStatus("error")
      return
    }
    setStatus("loading")
    setErrorMsg("")
    try {
      const res = await fetch(`${SERVER_URL}/email-subscriptions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to subscribe")
      setStatus("success")
      setEmail("")
    } catch (e) {
      setErrorMsg(
        e instanceof Error
          ? e.message
          : "Something went wrong. Please try again.",
      )
      setStatus("error")
    }
  }

  return (
    <footer className="bg-gradient-to-b from-[#0a0a14] to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src={image_Pektus_Logo_Gradient}
                alt="Pektus"
                className="h-8 w-8 rounded-tr-[6px] rounded-bl-[6px]"
              />
              <span className="text-xl font-extrabold tracking-wide">
                PEKTUS
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              The Impact Sponsorship Platform for Underserved &amp; Emerging
              Athletes
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://instagram.com/pektusimpact"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pektus on Instagram"
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/company/pektus"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pektus on LinkedIn"
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              Platform
            </p>
            <ul className="space-y-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "About", to: "/about" },
                { label: "Impact & UN SDGs", to: "/impact" },
                { label: "Stories", to: "/stories" },
                { label: "Leeds Pilot", to: "/leeds" },
              ].map(({ label, to }) => (
                <li key={label}>
                  <button
                    onClick={() => goTop(to)}
                    className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Governance */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              Trust &amp; Governance
            </p>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => goLegal("pilot-disclaimer")}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Pilot Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => goLegal("terms-of-use")}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Terms of Use
                </button>
              </li>
              <li>
                <button
                  onClick={() => goLegal("privacy-policy")}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li className="pt-1">
                <a
                  href="mailto:impact@pektus.co.uk"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  impact@pektus.co.uk
                </a>
              </li>
            </ul>
          </div>

          {/* Stay Updated */}
          <div className="w-full min-w-[260px] max-w-[360px]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f5c518] mb-2">
              Stay updated
            </p>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Get the latest news as we build the future of fair sponsorship.
            </p>

            {status === "success" ? (
              <div className="flex items-center gap-3 bg-green-900/30 border border-green-700/50 rounded-2xl px-4 py-3">
                <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                <div>
                  <p className="text-green-300 font-semibold text-sm">
                    You're subscribed!
                  </p>
                  <p className="text-green-400/70 text-xs mt-0.5">
                    We'll keep you in the loop.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status === "error") setStatus("idle")
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                  placeholder="Enter your email"
                  disabled={status === "loading"}
                  className="w-full px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#4f39f6] transition-colors disabled:opacity-50"
                />
                {status === "error" && (
                  <p className="text-red-400 text-xs px-1">{errorMsg}</p>
                )}
                <button
                  onClick={handleSubscribe}
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#4f39f6] hover:bg-[#4030d6] disabled:opacity-60 text-white rounded-full text-sm font-semibold transition-colors"
                >
                  {status === "loading" ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Subscribing…
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-xs text-gray-500 leading-relaxed max-w-2xl">
            <button
              onClick={() => goLegal("pilot-disclaimer")}
              className="font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Pilot Disclaimer:
            </button>{" "}
            Pektus is currently in early-access pilot mode. Features,
            partnerships, and data are subject to change.
          </p>
          <p className="text-xs text-gray-600 shrink-0">
            © 2026 PEKTUS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
