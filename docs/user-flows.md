# Pektus user flows

This document describes the implemented live and demo journeys, their data
destinations, and the operational dependencies required for each flow.

## Experience map

```mermaid
flowchart TD
  Home[Home / Leeds / Community] --> PilotCTA[Join the pilot]
  PilotCTA --> PilotForm[Pilot signup form]
  PilotForm -->|Success| PilotThanks[Pilot confirmation]
  PilotForm -->|Writes| PilotTable[(pilot_signups)]

  Home --> AthleteCTA[Join as an athlete]
  AthleteCTA --> AthleteForm[Athlete / team / programme form]
  AthleteForm -->|Not signed in| Auth[Google or email sign-in]
  Auth --> Complete[Complete signup]
  AthleteForm -->|Already signed in| AthleteAPI[Create profile]
  Complete --> AthleteAPI
  AthleteAPI --> Profiles[(profiles)]
  AthleteAPI --> RoleDetails[(athlete_details / team_details / community_details)]
  AthleteAPI -->|Success| PublicProfile[Published profile]
  AthleteAPI -->|Failure| Retry[Saved form + retry screen]

  Home --> SponsorCTA[Join as a sponsor]
  SponsorCTA --> SponsorForm[Sponsor profile form]
  SponsorForm -->|Not signed in| Auth
  SponsorForm -->|Already signed in| SponsorAPI[Create sponsor]
  Complete --> SponsorAPI
  SponsorAPI --> Sponsors[(sponsors)]
  SponsorAPI -->|Success| SponsorDashboard[Sponsor dashboard]
  SponsorAPI -->|Failure| Retry

  Community[Community directory] --> PublicProfile
  PublicProfile --> Support[Express support]
  Support -->|Not signed in| Auth
  Auth --> CompleteSupport[Complete support]
  CompleteSupport --> SupportAPI
  Support -->|Signed in| SupportAPI[Record support interest]
  SupportAPI --> Interests[(support_interactions)]
  SupportAPI -->|Success| SupportConfirmation[Support confirmation]

  Home --> Demo[Interactive demo]
  Demo --> DemoAthlete[Example athlete onboarding]
  Demo --> DemoSponsor[Example sponsor onboarding]
  DemoAthlete --> DemoProfile[Example profile/dashboard]
  DemoSponsor --> DemoSponsorDashboard[Example sponsor dashboard]
```

## Route and destination matrix

| Entry point | Primary route | Authentication | Success destination | Data destination |
| --- | --- | --- | --- | --- |
| Join the pilot | Modal from Home, Leeds, or `/pilot` | Not required | In-modal confirmation | `pilot_signups` |
| Athlete / team / programme signup | `/athlete` | Required before submission | Public profile (`/a/:slug`, `/t/:slug`, or `/c/:slug`) | `profiles` plus matching detail table |
| Sponsor signup | `/sponsor` | Required before submission | `/sponsor/dashboard` | `sponsors` |
| Returning account | `/login` | Google or email link | Requested protected route or `/account` | Supabase Auth |
| Express support | Public profile | Required before submission | Confirmation, then profile or community | `support_interactions` |
| Demo journeys | `/demo/*` | Not required | Demo dashboard/profile | No live writes |

## Statistics

The Community page obtains a count-only response from:

`/functions/v1/make-server-289cefc2/community`

The displayed total is:

`Founding Contributors = athlete profiles + sponsors + pilot signups`

The endpoint must be deployed before the live page can show the private
`pilot_signups` aggregate. Browser clients must not fetch full signup records.

## Implemented continuity safeguards

- Pending athlete and sponsor forms survive authentication redirects.
- `/complete-signup` retries failed submissions without deleting the saved form.
- Pending support choices survive authentication redirects.
- `/complete-support` records or retries support without re-entering details.
- Protected dashboards redirect users without the required profile to the
  appropriate creation flow.
- Unknown routes show a dedicated 404 page.
- Demo routes are clearly separated and do not submit live data.

## Remaining operational dependency

- Deploy the current `make-server-289cefc2` Edge Function and database
  migrations. Until that deployment is complete, Community cannot safely read
  the pilot-signup count and the live total remains unavailable.
