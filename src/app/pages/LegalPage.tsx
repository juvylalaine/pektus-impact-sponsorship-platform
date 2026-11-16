import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router"
import { useSEO } from "../utils/seo"
import { SharedCTA } from "../components/SharedCTA"

const SECTIONS = [
  { id: "pilot-disclaimer", label: "Pilot Disclaimer" },
  { id: "terms-of-use", label: "Terms of Use" },
  { id: "privacy-policy", label: "Privacy Policy" },
]

export function LegalPage() {
  const location = useLocation()
  const navigate = useNavigate()
  useSEO({
    title: "Legal — Privacy Policy, Terms & Pilot Disclaimer",
    description:
      "Read the Pektus Privacy Policy, Terms of Use, and Pilot Programme Disclaimer. We are committed to transparency, data protection, and your rights.",
    keywords:
      "Pektus privacy policy, terms of use, pilot disclaimer, data protection, GDPR",
    canonical: "https://pektus.co.uk/legal",
    noIndex: true,
  })

  // Scroll to anchor on mount or hash change
  useEffect(() => {
    const hash = location.hash.replace("#", "")
    if (hash) {
      setTimeout(() => {
        document
          .getElementById(hash)
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 80)
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }, [location.hash])

  const scrollTo = (id: string) => {
    navigate(`/legal#${id}`)
    setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 80)
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="pt-28 pb-16 md:pt-32 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-3">
              Trust &amp; Governance
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Legal &amp; Transparency
            </h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              Pektus is committed to operating responsibly. This page covers our
              pilot disclaimer, terms of use, and privacy practices.
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 py-12 flex gap-12 items-start">
          {/* Sticky sidebar nav */}
          <aside className="hidden lg:block w-52 shrink-0 sticky top-24">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              On this page
            </p>
            <nav className="flex flex-col gap-1">
              {SECTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left text-sm text-gray-500 hover:text-indigo-600 font-medium py-1.5 border-l-2 border-transparent hover:border-indigo-400 pl-3 transition-all"
                >
                  {label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1 space-y-16">
            {/* Pilot Disclaimer */}
            <section id="pilot-disclaimer" className="scroll-mt-24">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
                  Pilot Disclaimer
                </h2>
                <p className="text-xs text-amber-700 font-semibold uppercase tracking-widest mb-6">
                  Early-Access Pilot Mode
                </p>

                <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
                  <p>
                    Pektus runs in early-access pilot mode across the UK and
                    select international markets. It is led by its founder and
                    tested with founding users.
                  </p>
                  <p>
                    Submitting an application, joining the waitlist, or engaging
                    with the platform{" "}
                    <strong>
                      does not guarantee sponsorship, funding, or placement.
                    </strong>
                  </p>
                  <p>
                    Pektus acts solely as a facilitator of introductions and
                    opportunities and{" "}
                    <strong>
                      does not act as an employer, agent, broker, or financial
                      intermediary.
                    </strong>
                  </p>
                  <p>
                    By using this platform, users acknowledge they are
                    participating in an evolving service and agree they are
                    helping shape its future. Features, partnerships, and data
                    are subject to change as the platform develops.
                  </p>
                </div>
              </div>
            </section>

            {/* Terms of Use */}
            <section id="terms-of-use" className="scroll-mt-24">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
                  Terms of Use
                </h2>

                <div className="space-y-6 text-gray-700 text-sm leading-relaxed">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Platform Purpose
                    </h3>
                    <p>
                      Pektus is a digital platform designed to facilitate
                      introductions between athletes, teams, and sponsors. It
                      does not guarantee sponsorship outcomes, financial
                      support, or partnerships.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Independent Agreements
                    </h3>
                    <p>
                      Any agreements made between athletes and sponsors are
                      independent arrangements made without Pektus involvement.
                      Pektus is not party to any financial or contractual
                      arrangement between users.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      User Responsibilities
                    </h3>
                    <p>
                      Users must provide accurate information and behave
                      ethically at all times. Pektus reserves the right to
                      suspend or remove access where misuse, misrepresentation,
                      or unethical behaviour is identified.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      As-Is Service
                    </h3>
                    <p>
                      The platform is provided on an "as is" basis during its
                      pilot phase. While we strive for reliability, we cannot
                      guarantee uninterrupted access. These terms may be updated
                      as the platform evolves — continued use constitutes
                      acceptance of any changes.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Privacy Policy */}
            <section id="privacy-policy" className="scroll-mt-24">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
                  Privacy Policy
                </h2>
                <p className="text-xs text-indigo-600 font-semibold uppercase tracking-widest mb-6">
                  UK GDPR Compliant
                </p>

                <div className="space-y-6 text-gray-700 text-sm leading-relaxed">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      What we collect
                    </h3>
                    <p>
                      We collect personal information such as names, email
                      addresses, and application details when users apply to the
                      platform or register as a sponsor.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      How we use your data
                    </h3>
                    <p>
                      Your data is used solely to facilitate introductions,
                      match athletes with sponsors, and improve the Pektus
                      platform. We do not sell personal data or share it with
                      third parties for marketing purposes.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Your rights
                    </h3>
                    <p>
                      Under UK GDPR, you have the right to access, correct, or
                      request deletion of your personal data at any time. To
                      exercise these rights, contact us at{" "}
                      <a
                        href="mailto:hello@pektus.co.uk"
                        className="text-indigo-600 hover:underline font-medium"
                      >
                        hello@pektus.co.uk
                      </a>
                      .
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Policy updates
                    </h3>
                    <p>
                      This policy may be updated as the platform develops. We
                      will notify users of material changes via email or an
                      in-platform notice.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <p className="text-xs text-gray-400 pb-8">
              Last updated: 2026. © 2026 PEKTUS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
      <SharedCTA />
    </>
  )
}
