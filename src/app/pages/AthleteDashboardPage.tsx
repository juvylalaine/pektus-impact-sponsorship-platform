import { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router"
import { AthleteProfileView } from "../components/AthleteProfileView"
import {
  ProfileLoading,
  ProfileUnavailable,
} from "../components/ProfilePageState"
import { useAuth } from "../context/AuthContext"
import {
  fetchOwnedProfile,
  profileSupportStatus,
  ProfileViewModel,
} from "../services/profiles"
import { useSEO } from "../utils/seo"

export function AthleteDashboardPage() {
  const navigate = useNavigate()
  const { session } = useAuth()
  const [profile, setProfile] = useState<ProfileViewModel | null>(null)
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error">(
    "loading",
  )

  useSEO({
    title: "Athlete Dashboard",
    description: "Securely manage your Pektus profile and support activity.",
    noIndex: true,
  })

  useEffect(() => {
    if (!session) return
    fetchOwnedProfile(session.access_token)
      .then((result) => {
        setProfile(result)
        setState(result ? "ready" : "missing")
      })
      .catch(() => setState("error"))
  }, [session?.access_token])

  if (state === "loading") return <ProfileLoading />
  if (state === "missing") {
    return <Navigate to="/athlete" replace />
  }
  if (state !== "ready" || !profile) return <ProfileUnavailable error />

  return (
    <AthleteProfileView
      athlete={profile}
      viewerType="athlete"
      supportStatus={profileSupportStatus(profile)}
      onBack={() => navigate("/account")}
      mode="live"
    />
  )
}
