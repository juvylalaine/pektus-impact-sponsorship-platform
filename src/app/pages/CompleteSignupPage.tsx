import { useCallback, useEffect, useRef, useState } from "react"
import { AlertCircle, ArrowLeft, Loader2, RefreshCw } from "lucide-react"
import { useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext"
import { projectId } from "/utils/supabase/info"

interface PendingSubmission {
  type: "athlete" | "sponsor"
  payload: Record<string, unknown>
  rolePrefix?: string
  slug?: string
}

function readPendingSubmission(): PendingSubmission | null {
  try {
    const value = localStorage.getItem("pektus_pending_submission")
    if (!value) return null
    const parsed = JSON.parse(value)
    if (
      (parsed?.type !== "athlete" && parsed?.type !== "sponsor") ||
      !parsed?.payload
    ) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function CompleteSignupPage() {
  const navigate = useNavigate()
  const { session } = useAuth()
  const started = useRef(false)
  const [status, setStatus] = useState<"submitting" | "error" | "missing">(
    "submitting",
  )
  const [message, setMessage] = useState("")

  const completeSignup = useCallback(async () => {
    const pending = readPendingSubmission()
    if (!pending || !session) {
      setStatus("missing")
      return
    }

    setStatus("submitting")
    setMessage("")

    try {
      const endpoint = pending.type === "sponsor" ? "sponsors" : "athletes"
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify(pending.payload),
        },
      )
      const result = await response.json()
      if (!response.ok || !result.success) {
        throw new Error(result.error || "We could not complete your signup.")
      }

      localStorage.removeItem("pektus_pending_submission")
      localStorage.removeItem("pektus_auth_return_to")

      if (
        pending.type === "athlete" &&
        pending.rolePrefix &&
        pending.slug
      ) {
        navigate(`/${pending.rolePrefix}/${pending.slug}`, { replace: true })
      } else {
        navigate("/sponsor/dashboard", { replace: true })
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not complete your signup.",
      )
      setStatus("error")
    }
  }, [navigate, session])

  useEffect(() => {
    if (!session || started.current) return
    started.current = true
    void completeSignup()
  }, [completeSignup, session])

  const retry = () => {
    started.current = true
    void completeSignup()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a14] px-5 py-28">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.045] p-8 text-center shadow-2xl sm:p-10">
        {status === "submitting" ? (
          <>
            <Loader2 className="mx-auto size-10 animate-spin text-[#a78bfa]" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              Finishing your signup
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Your account is secure. We are now creating your Pektus profile.
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-amber-400/10">
              <AlertCircle className="size-6 text-amber-300" />
            </div>
            <h1 className="mt-6 text-2xl font-bold text-white">
              {status === "missing"
                ? "No signup is waiting"
                : "Your signup is saved"}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              {status === "missing"
                ? "Start an athlete or sponsor profile and we will bring you back here after secure sign-in."
                : `${message} Your form is still safely stored in this browser, so you can retry without starting again.`}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {status === "error" && (
                <button
                  onClick={retry}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white hover:bg-[#6d28d9]"
                >
                  <RefreshCw className="size-4" />
                  Try again
                </button>
              )}
              <button
                onClick={() => {
                  const type = readPendingSubmission()?.type
                  localStorage.removeItem("pektus_pending_submission")
                  navigate(
                    type === "sponsor" ? "/sponsor" : "/athlete",
                  )
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-bold text-white"
              >
                <ArrowLeft className="size-4" />
                Back to signup
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
