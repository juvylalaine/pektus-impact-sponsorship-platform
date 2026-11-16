import { ArrowLeft, Home } from "lucide-react"
import { useNavigate } from "react-router"
import { useSEO } from "../utils/seo"

export function NotFoundPage() {
  const navigate = useNavigate()

  useSEO({
    title: "Page Not Found",
    description: "The requested Pektus page could not be found.",
    noIndex: true,
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a14] px-5 py-28">
      <div className="w-full max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#a78bfa]">
          404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white">
          This page has moved or does not exist.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/50">
          Return home or go back to continue exploring Pektus.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#7c3aed] px-5 text-sm font-bold text-white"
          >
            <Home className="size-4" />
            Go home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-bold text-white"
          >
            <ArrowLeft className="size-4" />
            Go back
          </button>
        </div>
      </div>
    </div>
  )
}
