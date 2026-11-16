import { ArrowRight, BarChart3, Eye, ShieldCheck } from "lucide-react"
import { useNavigate } from "react-router"
import { SponsorSignupSection } from "../components/SponsorSignupSection"
import { useSEO } from "../utils/seo"

export function SponsorPage({ mode = "live" }: { mode?: "live" | "demo" }) {
  const navigate = useNavigate()
  useSEO({
    title: mode === "demo" ? "Demo Sponsor Journey" : "For Sponsors",
    description:
      "Discover transparent athlete support opportunities and create a secure Pektus sponsor profile.",
    canonical:
      mode === "demo"
        ? "https://pektus.co.uk/demo/sponsor"
        : "https://pektus.co.uk/sponsor",
    noIndex: mode === "demo",
  })

  return (
    <div className="min-h-screen bg-[#0a0a14]">
      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8">
        <div className="absolute right-[-10%] top-0 size-[520px] rounded-full bg-[#7c3aed]/16 blur-[130px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7c3aed]/30 bg-[#7c3aed]/10 px-3 py-1.5">
              <ShieldCheck className="size-3.5 text-[#c4b5fd]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c4b5fd]">
                Purpose-led sponsorship
              </span>
            </div>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl">
              Back potential with
              <br />
              <span className="text-[#f5c518]">
                clarity and accountability.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
              Discover published needs, express interest securely and follow the
              impact of your support without exposing private evidence publicly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  navigate(
                    mode === "demo" ? "/demo/sponsor/dashboard" : "/community",
                  )
                }
                className="flex h-12 items-center gap-2 rounded-full bg-[#7c3aed] px-6 text-sm font-bold text-white hover:bg-[#6d28d9]"
              >
                {mode === "demo"
                  ? "Preview sponsor dashboard"
                  : "Discover the community"}{" "}
                <ArrowRight className="size-4" />
              </button>
              <button
                onClick={() =>
                  navigate(
                    mode === "demo" ? "/demo/a/sarah-johnson" : "/demo/sponsor",
                  )
                }
                className="h-12 rounded-full border border-white/15 px-6 text-sm font-bold text-white hover:bg-white/8"
              >
                {mode === "demo"
                  ? "View public profile"
                  : "Try the sponsor demo"}
              </button>
            </div>
          </div>
          <div className="grid gap-3">
            {[
              {
                icon: Eye,
                title: "Transparent needs",
                body: "Support categories and goals come directly from the canonical profile.",
              },
              {
                icon: ShieldCheck,
                title: "Private by design",
                body: "Sensitive activity is restricted to connected accounts and authorised reviewers.",
              },
              {
                icon: BarChart3,
                title: "Measurable progress",
                body: "Track accepted support and verified outcomes as the partnership develops.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-white/8 bg-white/[0.04] p-5 backdrop-blur-sm"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/15">
                  <Icon className="size-4 text-[#c4b5fd]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">{title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="sponsor-signup-section"
        className="bg-[#f5f5fa] px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <SponsorSignupSection mode={mode} />
        </div>
      </section>
    </div>
  )
}
