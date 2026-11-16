import { Outlet, useNavigate } from "react-router"
import faviconSrc from "@/imports/Pektus_Logo_Gradient-1.png"
import { useEffect } from "react"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { AuthProvider, useAuth } from "../context/AuthContext"
import { PilotModalProvider } from "../context/PilotModalContext"
import { supabase } from "../supabaseClient"

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pektus",
  url: "https://pektus.co.uk",
  logo: "https://pektus.co.uk/logo.png",
  description:
    "Pektus is an impact sponsorship platform connecting underserved and emerging athletes with mission-driven sponsors aligned to the UN Sustainable Development Goals.",
  sameAs: [
    "https://instagram.com/pektusimpact",
    "https://www.linkedin.com/company/pektus",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "impact@pektus.co.uk",
    contactType: "customer support",
  },
}

function JsonLdSchema() {
  useEffect(() => {
    const existing = document.getElementById("org-schema")
    if (existing) return
    const script = document.createElement("script")
    script.id = "org-schema"
    script.type = "application/ld+json"
    script.textContent = JSON.stringify(ORG_SCHEMA)
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [])
  return null
}

function Favicon() {
  useEffect(() => {
    // Remove any existing favicon links injected by the platform
    document
      .querySelectorAll(
        'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]',
      )
      .forEach((el) => el.remove())

    const ts = Date.now()
    const addLink = (rel: string, sizes?: string) => {
      const link = document.createElement("link")
      link.rel = rel
      link.type = "image/png"
      link.href = faviconSrc + "?v=" + ts
      if (sizes) link.setAttribute("sizes", sizes)
      document.head.appendChild(link)
    }

    addLink("icon", "32x32")
    addLink("shortcut icon")
    addLink("apple-touch-icon", "180x180")
  }, [])
  return null
}

function RootLayoutInner() {
  const navigate = useNavigate()
  const { user, session } = useAuth()

  useEffect(() => {
    if (!user || !session) return

    // 1. Hand pending forms to a dedicated retry-safe completion page.
    const raw = localStorage.getItem("pektus_pending_submission")
    if (raw) {
      try {
        JSON.parse(raw)
      } catch {
        localStorage.removeItem("pektus_pending_submission")
        return
      }
      if (window.location.pathname !== "/complete-signup") {
        navigate("/complete-signup", { replace: true })
      }
      return
    }

    // 2. Resume an expression of support after authentication.
    const pendingSupport = localStorage.getItem("pektus_pending_support")
    if (pendingSupport) {
      try {
        JSON.parse(pendingSupport)
      } catch {
        localStorage.removeItem("pektus_pending_support")
        return
      }
      if (window.location.pathname !== "/complete-support") {
        navigate("/complete-support", { replace: true })
      }
      return
    }

    // 3. Look up stored intent and existing profile, then route accordingly
    const storedIntent = localStorage.getItem("pektus_auth_intent")
    localStorage.removeItem("pektus_auth_intent")
    const returnTo = localStorage.getItem("pektus_auth_return_to")
    localStorage.removeItem("pektus_auth_return_to")

    if (
      returnTo?.startsWith("/") &&
      !returnTo.startsWith("//") &&
      returnTo !== "/login"
    ) {
      navigate(returnTo, { replace: true })
      return
    }

    const isRootOrProfile =
      window.location.pathname === "/" ||
      window.location.pathname === "/profile"
    if (!isRootOrProfile) return

    supabase
      .from("profiles")
      .select("slug, role_type")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.slug && data?.role_type) {
          navigate("/account", { replace: true })
        } else if (storedIntent === "get-support") {
          navigate("/athlete", { replace: true })
        } else if (storedIntent === "give-support") {
          navigate("/sponsor", { replace: true })
        } else {
          navigate("/account", { replace: true })
        }
      })
  }, [user?.id, session?.access_token])

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLdSchema />
      <Favicon />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export function RootLayout() {
  return (
    <AuthProvider>
      <PilotModalProvider>
        <RootLayoutInner />
      </PilotModalProvider>
    </AuthProvider>
  )
}
