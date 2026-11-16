import { useNavigate, useParams } from "react-router"
import { AthleteProfileView } from "../components/AthleteProfileView"
import { ProfileUnavailable } from "../components/ProfilePageState"
import { useSEO } from "../utils/seo"
import { profileSupportStatus } from "../services/profiles"
import { DemoBanner } from "./DemoBanner"
import { getDemoProfile } from "./data"

export function DemoProfilePage({
  ownerView = false,
}: {
  ownerView?: boolean
}) {
  const params = useParams()
  const navigate = useNavigate()
  const profile = getDemoProfile(ownerView ? "sarah-johnson" : params.slug)

  useSEO({
    title: ownerView
      ? "Demo Athlete Dashboard"
      : `${profile?.name || "Profile"} Demo`,
    description: "Example Pektus profile using non-live data.",
    noIndex: true,
  })

  if (!profile) return <ProfileUnavailable demo />

  return (
    <div className="pt-16">
      <DemoBanner compact />
      <AthleteProfileView
        athlete={profile}
        viewerType={ownerView ? "athlete" : "sponsor"}
        supportStatus={profileSupportStatus(profile)}
        onBack={() => navigate(ownerView ? "/demo" : "/demo/sponsor/dashboard")}
        mode="demo"
      />
    </div>
  )
}
