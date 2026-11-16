import { createBrowserRouter, Navigate } from "react-router"
import { RootLayout } from "./layouts/RootLayout"
import { PilotHomePage } from "./pages/PilotHomePage"
import { PilotPage } from "./pages/PilotPage"
import { SponsorPage } from "./pages/SponsorPage"
import { SponsorDashboardPage } from "./pages/SponsorDashboardPage"
import { CommunityPage } from "./pages/CommunityPage"
import { PublicProfilePage } from "./pages/PublicProfilePage"
import { AthleteDashboardPage } from "./pages/AthleteDashboardPage"
import { ResourcesPage } from "./pages/ResourcesPage"
import { ImpactPage } from "./pages/ImpactPage"
import { AboutPage } from "./pages/AboutPage"
import { StoriesPage } from "./pages/StoriesPage"
import { LegalPage } from "./pages/LegalPage"
import { LeedsPage } from "./pages/LeedsPage"
import { LoginPage } from "./pages/LoginPage"
import { AccountPage } from "./pages/AccountPage"
import { AdminPage } from "./pages/AdminPage"
import { CompleteSignupPage } from "./pages/CompleteSignupPage"
import { CompleteSupportPage } from "./pages/CompleteSupportPage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { AthleteProfileScreen } from "./components/AthleteProfileScreen"
import { RequireAuth } from "./components/RequireAuth"
import { RequireAdmin } from "./components/RequireAdmin"
import { DemoHomePage } from "./demo/DemoHomePage"
import { DemoSponsorDashboardPage } from "./demo/DemoSponsorDashboardPage"
import { DemoProfilePage } from "./demo/DemoProfilePage"
import {
  DemoAthleteOnboardingPage,
  DemoSponsorOnboardingPage,
} from "./demo/DemoOnboardingPages"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <PilotHomePage /> },
      { path: "community", element: <CommunityPage /> },
      { path: "discover", element: <Navigate to="/community" replace /> },
      { path: "explore", element: <Navigate to="/community" replace /> },
      { path: "sponsor", element: <SponsorPage /> },
      {
        path: "sponsor/dashboard",
        element: (
          <RequireAuth context="sponsor">
            <SponsorDashboardPage />
          </RequireAuth>
        ),
      },
      {
        path: "athlete",
        element: (
          <AthleteProfileScreen
            onBack={() => window.history.back()}
            onViewDashboard={() => {
              window.location.href = "/athlete/dashboard"
            }}
            onCreateProfile={() => {
              window.location.href = "/athlete/dashboard"
            }}
          />
        ),
      },
      {
        path: "athlete/dashboard",
        element: (
          <RequireAuth context="athlete">
            <AthleteDashboardPage />
          </RequireAuth>
        ),
      },
      { path: "a/:slug", element: <PublicProfilePage /> },
      { path: "t/:slug", element: <PublicProfilePage /> },
      { path: "c/:slug", element: <PublicProfilePage /> },
      { path: "login", element: <LoginPage /> },
      {
        path: "account",
        element: (
          <RequireAuth>
            <AccountPage />
          </RequireAuth>
        ),
      },
      {
        path: "complete-signup",
        element: (
          <RequireAuth>
            <CompleteSignupPage />
          </RequireAuth>
        ),
      },
      {
        path: "complete-support",
        element: (
          <RequireAuth context="support">
            <CompleteSupportPage />
          </RequireAuth>
        ),
      },
      {
        path: "admin",
        element: (
          <RequireAdmin>
            <AdminPage />
          </RequireAdmin>
        ),
      },
      { path: "demo", element: <DemoHomePage /> },
      { path: "demo/athlete", element: <DemoAthleteOnboardingPage /> },
      { path: "demo/sponsor", element: <DemoSponsorOnboardingPage /> },
      { path: "demo/sponsor/dashboard", element: <DemoSponsorDashboardPage /> },
      {
        path: "demo/athlete/dashboard",
        element: <DemoProfilePage ownerView />,
      },
      { path: "demo/a/:slug", element: <DemoProfilePage /> },
      { path: "demo/t/:slug", element: <DemoProfilePage /> },
      { path: "demo/c/:slug", element: <DemoProfilePage /> },
      { path: "resources", element: <ResourcesPage /> },
      { path: "impact", element: <ImpactPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "stories", element: <StoriesPage /> },
      { path: "legal", element: <LegalPage /> },
      { path: "pilot", element: <PilotPage /> },
      { path: "leeds", element: <LeedsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
