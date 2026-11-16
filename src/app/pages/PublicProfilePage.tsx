import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { AthleteProfileView } from "../components/AthleteProfileView"
import {
  ProfileLoading,
  ProfileUnavailable,
} from "../components/ProfilePageState"
import {
  fetchPublicProfileBySlug,
  profileSupportStatus,
  ProfileViewModel,
} from "../services/profiles"
import { useSEO } from "../utils/seo"

export function PublicProfilePage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState<ProfileViewModel | null>(null)
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error">(
    "loading",
  )

  useSEO({
    title: profile?.name || "Published Profile",
    description:
      profile?.description || "View a published Pektus support profile.",
    canonical: `https://pektus.co.uk${window.location.pathname}`,
  })

  useEffect(() => {
    if (!slug) {
      setState("missing")
      return
    }
    window.scrollTo({ top: 0, behavior: "instant" })
    fetchPublicProfileBySlug(slug)
      .then((result) => {
        setProfile(result)
        setState(result ? "ready" : "missing")
      })
      .catch(() => setState("error"))
  }, [slug])

  if (state === "loading") return <ProfileLoading />
  if (state !== "ready" || !profile)
    return <ProfileUnavailable error={state === "error"} />

  return (
    <AthleteProfileView
      athlete={profile}
      viewerType="sponsor"
      supportStatus={profileSupportStatus(profile)}
      onBack={() => navigate("/community")}
      mode="live"
    />
  )
}
