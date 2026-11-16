import { useCallback, useEffect, useRef, useState } from "react"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from "lucide-react"
import { useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext"
import { projectId } from "/utils/supabase/info"

interface PendingSupport {
  athlete_id: string
  athlete_name: string
  athlete_path: string
  amount: number
  category: string
  message: string | null
}

function readPendingSupport(): PendingSupport | null {
  try {
    const value = localStorage.getItem("pektus_pending_support")
    if (!value) return null
    const parsed = JSON.parse(value)
    if (!parsed?.athlete_id || !parsed?.amount || !parsed?.category) return null
    return parsed
  } catch {
    return null
  }
}

export function CompleteSupportPage() {
  const navigate = useNavigate()
  const { session } = useAuth()
  const started = useRef(false)
  const [pending] = useState(readPendingSupport)
  const [status, setStatus] = useState<
    "submitting" | "success" | "error" | "missing"
  >(pending ? "submitting" : "missing")
  const [message, setMessage] = useState("")

  const submitSupport = useCallback(async () => {
    const support = readPendingSupport()
    if (!support || !session) {
      setStatus("missing")
      return
    }

    setStatus("submitting")
    setMessage("")
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/support-interest`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify(support),
        },
      )
      const result = await response.json()
      if (!response.ok || !result.success) {
        throw new Error(result.error || "We could not record your interest.")
      }
      localStorage.removeItem("pektus_pending_support")
      localStorage.removeItem("pektus_auth_return_to")
      setStatus("success")
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not record your interest.",
      )
      setStatus("error")
    }
  }, [session])

  useEffect(() => {
    if (!session || started.current || !pending) return
    started.current = true
    void submitSupport()
  }, [pending, session, submitSupport])

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a14] px-5 py-28">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.045] p-8 text-center shadow-2xl sm:p-10">
        {status === "submitting" && (
          <>
            <Loader2 className="mx-auto size-10 animate-spin text-[#a78bfa]" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              Recording your support
            </h1>
            <p className="mt-3 text-sm text-white/50">
              Please keep this window open for a moment.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2 className="mx-auto size-12 text-emerald-400" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              Your interest is recorded
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Your offer to support {pending?.athlete_name || "this profile"}{" "}
              has been saved. Pektus can now help coordinate the next step.
            </p>
          </>
        )}

        {(status === "error" || status === "missing") && (
          <>
            <AlertCircle className="mx-auto size-12 text-amber-300" />
            <h1 className="mt-6 text-2xl font-bold text-white">
              {status === "missing"
                ? "No support request is waiting"
                : "Your support choice is saved"}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              {status === "missing"
                ? "Choose a published profile to express your support."
                : `${message} You can retry without entering the details again.`}
            </p>
          </>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {status === "error" && (
            <button
              onClick={() => void submitSupport()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white"
            >
              <RefreshCw className="size-4" />
              Try again
            </button>
          )}
          {status === "success" && pending?.athlete_path && (
            <button
              onClick={() => navigate(pending.athlete_path)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white"
            >
              View profile
              <ArrowRight className="size-4" />
            </button>
          )}
          <button
            onClick={() => navigate("/community")}
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm font-bold text-white"
          >
            Explore the community
          </button>
        </div>
      </div>
    </div>
  )
}
