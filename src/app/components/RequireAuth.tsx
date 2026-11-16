import { ReactNode, useEffect, useState } from "react"
import { Navigate, useLocation } from "react-router"
import { useAuth } from "../context/AuthContext"
import { supabase } from "../supabaseClient"

export function RequireAuth({
  children,
  context = "login",
}: {
  children: ReactNode
  context?: "login" | "athlete" | "sponsor" | "support"
}) {
  const { user, isLoggedIn, isLoading } = useAuth()
  const location = useLocation()
  const [accessState, setAccessState] =
    useState<"checking" | "allowed" | "missing" | "error">(
      context === "athlete" || context === "sponsor" ? "checking" : "allowed",
    )

  useEffect(() => {
    if (!user || (context !== "athlete" && context !== "sponsor")) return

    let active = true
    const table = context === "athlete" ? "profiles" : "sponsors"
    supabase
      .from(table)
      .select("id")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        setAccessState(error ? "error" : data ? "allowed" : "missing")
      })

    return () => {
      active = false
    }
  }, [context, user?.id])

  if (isLoading || (isLoggedIn && accessState === "checking")) {
    return (
      <div className="min-h-screen bg-[#0a0a14] flex items-center justify-center">
        <div
          className="size-10 rounded-full border-2 border-[#7c3aed] border-t-transparent animate-spin"
          aria-label="Checking your session"
        />
      </div>
    )
  }

  if (!isLoggedIn) {
    const returnTo = `${location.pathname}${location.search}`
    return (
      <Navigate
        to={`/login?context=${context}&returnTo=${encodeURIComponent(returnTo)}`}
        replace
        state={{ from: returnTo }}
      />
    )
  }

  if (accessState === "missing") {
    return (
      <Navigate to={context === "athlete" ? "/athlete" : "/sponsor"} replace />
    )
  }

  if (accessState === "error") {
    return (
      <div className="min-h-screen bg-[#0a0a14] px-4 flex items-center justify-center">
        <div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <h1 className="text-xl font-bold text-white">
            We could not verify account access
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Please try again once the Pektus account service is available.
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
