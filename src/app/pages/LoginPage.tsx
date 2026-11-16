import { useEffect } from "react"
import { Navigate, useSearchParams } from "react-router"
import { AuthModal } from "../components/AuthModal"
import { AuthModalContext, useAuth } from "../context/AuthContext"

const VALID_CONTEXTS = new Set<AuthModalContext>([
  "login",
  "athlete",
  "sponsor",
  "support",
])

export function LoginPage() {
  const { isLoggedIn, isLoading } = useAuth()
  const [searchParams] = useSearchParams()
  const requestedContext = searchParams.get(
    "context",
  ) as AuthModalContext | null
  const context =
    requestedContext && VALID_CONTEXTS.has(requestedContext)
      ? requestedContext
      : "login"
  const returnTo = searchParams.get("returnTo")

  useEffect(() => {
    if (returnTo?.startsWith("/") && !returnTo.startsWith("//")) {
      localStorage.setItem("pektus_auth_return_to", returnTo)
    }
  }, [returnTo])

  if (!isLoading && isLoggedIn) {
    const target =
      returnTo?.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/"
    return <Navigate to={target} replace />
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a14] px-4 pb-16 pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.25),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.16),transparent_38%)]" />
      <div className="relative mx-auto mb-7 max-w-xl text-center">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#c4b5fd]">
          Secure account access
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Welcome to Pektus
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/55">
          Sign in to manage your profile, support activity, and private account
          information.
        </p>
      </div>
      <div className="relative">
        <AuthModal context={context} mode="page" />
      </div>
    </div>
  )
}
