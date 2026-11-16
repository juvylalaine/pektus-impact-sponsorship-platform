import { ArrowLeft, SearchX } from "lucide-react"
import { useNavigate } from "react-router"

export function ProfileLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a14]">
      <div className="text-center">
        <div className="mx-auto size-10 animate-spin rounded-full border-2 border-[#7c3aed] border-t-transparent" />
        <p className="mt-4 text-sm text-white/40">Loading profile…</p>
      </div>
    </div>
  )
}

export function ProfileUnavailable({
  demo = false,
  error = false,
}: {
  demo?: boolean
  error?: boolean
}) {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a14] p-5">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-9 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white/[0.05]">
          <SearchX className="size-6 text-white/45" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-white">
          {error ? "Profile service unavailable" : "Profile not found"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/45">
          {error
            ? "We could not load this profile safely. Please try again when the service is available."
            : "This profile does not exist, is not published, or has been removed."}
        </p>
        <button
          onClick={() => navigate(demo ? "/demo" : "/community")}
          className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white"
        >
          <ArrowLeft className="size-4" />{" "}
          {demo ? "Back to demo" : "Back to community"}
        </button>
      </div>
    </div>
  )
}
