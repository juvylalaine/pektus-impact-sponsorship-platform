import { AthleteProfileScreen } from "../components/AthleteProfileScreen"
import { SponsorPage } from "../pages/SponsorPage"
import { useSEO } from "../utils/seo"
import { DemoBanner } from "./DemoBanner"

export function DemoAthleteOnboardingPage() {
  useSEO({
    title: "Demo Athlete Onboarding",
    description:
      "Preview athlete profile creation with example-only form data.",
    noIndex: true,
  })
  return (
    <div className="pt-16">
      <DemoBanner />
      <AthleteProfileScreen
        mode="demo"
        onBack={() => {
          window.history.back()
        }}
        onViewDashboard={() => {
          window.location.href = "/demo/athlete/dashboard"
        }}
        onCreateProfile={() => {
          window.location.href = "/demo/athlete/dashboard"
        }}
      />
    </div>
  )
}

export function DemoSponsorOnboardingPage() {
  useSEO({
    title: "Demo Sponsor Onboarding",
    description: "Preview sponsor onboarding with example-only form data.",
    noIndex: true,
  })
  return (
    <div className="pt-16">
      <DemoBanner />
      <SponsorPage mode="demo" />
    </div>
  )
}
