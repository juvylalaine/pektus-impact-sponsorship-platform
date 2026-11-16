import { ArrowLeft, FlaskConical, X } from "lucide-react"
import { useLocation, useNavigate } from "react-router"

export function DemoBanner({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate()
  const location = useLocation()
  const links = [
    { label: "Overview", to: "/demo" },
    { label: "Athlete", to: "/demo/athlete" },
    { label: "Sponsor", to: "/demo/sponsor" },
    { label: "Public profile", to: "/demo/a/sarah-johnson" },
  ]
  return (
    <div className="relative z-30 border-b border-amber-300/20 bg-amber-300 text-[#17120a] shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2 sm:px-8">
        <button
          onClick={() =>
            window.history.length > 1 ? navigate(-1) : navigate("/demo")
          }
          aria-label="Go back"
          className="rounded-full p-1.5 hover:bg-black/10"
        >
          <ArrowLeft className="size-4" />
        </button>
        <FlaskConical className="size-4 shrink-0" />
        {compact ? (
          <p className="mr-auto text-xs font-extrabold">Interactive Demo</p>
        ) : (
          <p className="mr-auto text-xs font-semibold">
            <span className="font-extrabold">Interactive demo.</span>{" "}
            <span className="hidden lg:inline">
            {/* Example data only — nothing is submitted.*/}
            </span>
          </p>
        )}
        <nav className="order-3 flex w-full gap-1 overflow-x-auto pt-1 sm:order-none sm:w-auto sm:pt-0">
          {links.map((link) => (
            <button
              key={link.to}
              onClick={() => navigate(link.to)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                location.pathname === link.to ||
                (link.to !== "/demo" &&
                  location.pathname.startsWith(`${link.to}/`))
                  ? "bg-[#17120a] text-amber-200"
                  : "hover:bg-black/10"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => navigate("/")}
          aria-label="Exit demo"
          className="rounded-full p-1 hover:bg-black/10"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  )
}
