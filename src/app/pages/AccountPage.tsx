import { useEffect, useState } from "react"
import {
  ArrowRight,
  Building2,
  FlaskConical,
  LogOut,
  ShieldCheck,
  UserRound,
} from "lucide-react"
import { useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext"
import { supabase } from "../supabaseClient"

export function AccountPage() {
  const navigate = useNavigate()
  const { user, displayName, signOut } = useAuth()
  const isAdmin = user?.app_metadata?.role === "admin"
  const [hasProfile, setHasProfile] = useState(false)
  const [hasSponsor, setHasSponsor] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    Promise.all([
      supabase
        .from("profiles")
        .select("id")
        .eq("user_id", user.id)
        .limit(1)
        .maybeSingle(),
      supabase
        .from("sponsors")
        .select("id")
        .eq("user_id", user.id)
        .limit(1)
        .maybeSingle(),
    ]).then(([profileResult, sponsorResult]) => {
      setHasProfile(!!profileResult.data)
      setHasSponsor(!!sponsorResult.data)
      setIsLoading(false)
    })
  }, [user?.id])

  const cards = [
    {
      title: hasProfile
        ? "Manage your athlete profile"
        : "Create an athlete profile",
      body: hasProfile
        ? "Review your profile, activity, and support information."
        : "Tell sponsors about your journey, goals, and community impact.",
      icon: UserRound,
      action: () => navigate(hasProfile ? "/athlete/dashboard" : "/athlete"),
      accent: "bg-[#7c3aed]",
    },
    {
      title: hasSponsor ? "Open sponsor dashboard" : "Create a sponsor profile",
      body: hasSponsor
        ? "View athletes and manage the support connected to your account."
        : "Set up your supporter details and areas of interest.",
      icon: Building2,
      action: () => navigate(hasSponsor ? "/sponsor/dashboard" : "/sponsor"),
      accent: "bg-blue-600",
    },
    {
      title: "Explore the interactive demo",
      body: "Preview athlete and sponsor journeys using clearly labelled example data.",
      icon: FlaskConical,
      action: () => navigate("/demo"),
      accent: "bg-amber-500",
    },
    ...(isAdmin
      ? [
          {
            title: "Administration",
            body: "Review restricted operational activity and pilot records.",
            icon: ShieldCheck,
            action: () => navigate("/admin"),
            accent: "bg-emerald-600",
          },
        ]
      : []),
  ]

  return (
    <div className="min-h-screen bg-[#0a0a14] px-4 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a78bfa]">
              Your account
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
              Welcome{displayName ? `, ${displayName}` : ""}
            </h1>
            <p className="mt-2 text-sm text-white/50">{user?.email}</p>
          </div>
          <button
            onClick={async () => {
              await signOut()
              navigate("/")
            }}
            className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </div>

        <div className="grid gap-5 pt-8 md:grid-cols-2">
          {cards.map(({ title, body, icon: Icon, action, accent }) => (
            <button
              key={title}
              onClick={action}
              disabled={isLoading}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-left transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] disabled:opacity-60"
            >
              <div
                className={`flex size-11 items-center justify-center rounded-2xl ${accent}`}
              >
                <Icon className="size-5 text-white" />
              </div>
              <h2 className="mt-6 text-xl font-bold text-white">
                {isLoading ? "Checking account…" : title}
              </h2>
              <p className="mt-2 min-h-10 text-sm leading-relaxed text-white/50">
                {body}
              </p>
              <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#c4b5fd]">
                Continue
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-white/35">
          Your private account information is only available after secure
          sign-in.
        </p>
      </div>
    </div>
  )
}
