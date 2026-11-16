import image_Pektus_Logo_Gradient_1 from "@/imports/Pektus_Logo_Gradient-1.png"
import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router"
import { LogIn, LogOut, Menu, UserRound, X } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { usePilotModal } from "../context/PilotModalContext"

export function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn, displayName, signOut } = useAuth()

  const { openPilotModal } = usePilotModal()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.45)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const path = location.pathname
  const isActive = (p: string) =>
    p === "/" ? path === "/" : path === p || path.startsWith(p + "/")

  const navCls = (active: boolean) =>
    `relative py-1 text-sm font-semibold text-white transition-all whitespace-nowrap ${
      active
        ? "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white after:rounded-full"
        : "opacity-75 hover:opacity-100"
    }`

  const go = (to: string, scrollId?: string) => {
    navigate(to)
    setMobileOpen(false)
    if (scrollId) {
      setTimeout(() => {
        document
          .getElementById(scrollId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 120)
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <>
      <header
        style={{ willChange: "background-color, backdrop-filter" }}
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a14]/20 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-[auto_1fr_auto] items-center h-14 md:h-16 gap-4">
            {/* Logo — left */}
            <button
              onClick={() => go("/")}
              aria-label="Pektus — go to home"
              className="flex items-center gap-2.5 shrink-0 hover:opacity-80 transition-opacity"
            >
              <img
                src={image_Pektus_Logo_Gradient_1}
                alt="Pektus"
                className="h-8 w-8 md:h-9 md:w-9 rounded-tr-[6px] rounded-bl-[6px]"
              />
              <span className="text-white font-[Montserrat] text-xl md:text-[22px] font-bold tracking-wide leading-none">
                PEKTUS
              </span>
            </button>

            {/* Desktop nav — centred */}
            <div className="hidden lg:flex items-center justify-center gap-5">
              <button onClick={() => go("/")} className={navCls(isActive("/"))}>
                Home
              </button>
              <button
                onClick={() => go("/impact")}
                className={navCls(isActive("/impact"))}
              >
                Impact
              </button>
              <button
                onClick={() => go("/about")}
                className={navCls(isActive("/about"))}
              >
                About
              </button>
              <button
                onClick={() => go("/stories")}
                className={navCls(isActive("/stories"))}
              >
                Stories
              </button>
              <button
                onClick={() => go("/leeds")}
                className={navCls(isActive("/leeds"))}
              >
                Leeds
              </button>
              <button
                onClick={() => go("/demo")}
                className={navCls(isActive("/demo"))}
              >
                Demo
              </button>
              <button
                onClick={() => go("/community")}
                className={navCls(isActive("/community"))}
              >
                Community
              </button>
              {/*<button onClick={() => go('/resources')} className={navCls(isActive('/resources'))}>Resources</button>*/}
            </div>

            {/* Mobile: spacer so CTA+hamburger stay right */}
            <div className="lg:hidden" />

            {/* Right: CTA + mobile hamburger */}
            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => (isLoggedIn ? go("/account") : go("/login"))}
                className="hidden xl:flex h-9 items-center gap-2 rounded-full border border-white/20 px-3.5 text-xs font-semibold text-white/90 transition-colors hover:border-white/35 hover:bg-white/10"
              >
                {isLoggedIn ? (
                  <UserRound className="size-4" />
                ) : (
                  <LogIn className="size-4" />
                )}
                {isLoggedIn ? displayName || "My account" : "Sign in"}
              </button>
              <button
                onClick={() => openPilotModal()}
                className="px-4 h-9 md:h-10 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs md:text-sm font-bold rounded-full shadow-[0px_10px_10px_rgba(0,0,0,0.15)] transition-colors whitespace-nowrap"
              >
                Join the Pilot
              </button>
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-all"
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-14 md:top-16 z-40 lg:hidden bg-[#0a0a14]/98 backdrop-blur-md shadow-xl border-t border-white/10">
          <nav className="flex flex-col px-4 py-3 gap-0.5">
            {[
              { label: "Home", to: "/" },
              { label: "Impact", to: "/impact" },
              { label: "About", to: "/about" },
              { label: "Stories", to: "/stories" },
              { label: "Leeds", to: "/leeds" },
              { label: "Demo", to: "/demo" },
              { label: "Community", to: "/community" },
            ].map(({ label, to }) => (
              <button
                key={to}
                onClick={() => go(to)}
                className={`flex items-center px-3 py-3 rounded-lg text-sm font-semibold text-white text-left transition-all ${
                  isActive(to) ? "bg-white/15" : "hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
            <div className="mt-1 pt-1 border-t border-white/10">
              <button
                onClick={() => go(isLoggedIn ? "/account" : "/login")}
                className="w-full flex items-center gap-2 px-3 py-3 text-sm font-semibold text-white/85 hover:bg-white/10 rounded-lg text-left transition-colors"
              >
                {isLoggedIn ? (
                  <UserRound className="size-4" />
                ) : (
                  <LogIn className="size-4" />
                )}
                {isLoggedIn ? displayName || "My account" : "Sign in"}
              </button>
              <button
                onClick={() => openPilotModal()}
                className="w-full mt-1 px-3 py-3 text-sm font-bold text-white bg-[#7c3aed] hover:bg-[#6d28d9] rounded-lg text-left transition-colors"
              >
                Join the Pilot
              </button>
            </div>
            {isLoggedIn && (
              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between px-3 py-2">
                <span className="text-sm text-white/80 font-medium">
                  {displayName}
                </span>
                <button
                  onClick={async () => {
                    await signOut()
                    setMobileOpen(false)
                    navigate("/")
                  }}
                  className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <LogOut className="size-3.5" />
                  Log out
                </button>
              </div>
            )}
          </nav>
        </div>
      )}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  )
}
