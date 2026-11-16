import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react"
import { User, Session } from "@supabase/supabase-js"
import { supabase } from "../supabaseClient"

export type AuthModalContext = "login" | "athlete" | "sponsor" | "support"

interface AuthContextType {
  user: User | null
  session: Session | null
  isLoading: boolean
  isLoggedIn: boolean
  displayName: string
  openAuthModal: (context?: AuthModalContext, onSuccess?: () => void) => void
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authModalContext, setAuthModalContext] =
    useState<AuthModalContext>("login")
  const [authSuccessCallback, setAuthSuccessCallback] =
    useState<(() => void) | null>(null)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      setIsLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setIsLoading(false)

      if (_event === "SIGNED_IN" && session?.user) {
        // Fire any pending callback
        setAuthSuccessCallback((prev) => {
          if (prev) {
            prev()
            return null
          }
          return null
        })
        setAuthModalOpen(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const openAuthModal = useCallback(
    (context: AuthModalContext = "login", onSuccess?: () => void) => {
      setAuthModalContext(context)
      setAuthSuccessCallback(onSuccess ? () => onSuccess : null)
      setAuthModalOpen(true)
    },
    [],
  )

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    setSession(null)
  }, [])

  const displayName =
    user?.user_metadata?.full_name?.split(" ")[0] ||
    user?.user_metadata?.name?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    ""

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isLoading,
        isLoggedIn: !!user,
        displayName,
        openAuthModal,
        signOut,
      }}
    >
      {children}
      {/* AuthModal rendered here so it's always available */}
      {authModalOpen && (
        <AuthModalPortal
          context={authModalContext}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </AuthContext.Provider>
  )
}

const AUTH_FALLBACK: AuthContextType = {
  user: null,
  session: null,
  isLoading: true,
  isLoggedIn: false,
  displayName: "",
  openAuthModal: () => {},
  signOut: async () => {},
}

export function useAuth() {
  return useContext(AuthContext) ?? AUTH_FALLBACK
}

// Inline portal to avoid circular imports
import { AuthModal } from "../components/AuthModal"

function AuthModalPortal({
  context,
  onClose,
}: {
  context: AuthModalContext
  onClose: () => void
}) {
  return <AuthModal context={context} onClose={onClose} />
}
