import { ProfileViewModel } from "../services/profiles"

export const DEMO_PROFILES: ProfileViewModel[] = [
  {
    id: "demo-sarah-johnson",
    slug: "sarah-johnson",
    name: "Sarah Johnson",
    sport: "Rugby",
    level: "Amateur",
    location: "Leeds, UK",
    teamClub: "Leeds Warriors RFC",
    description:
      "I'm balancing work and training while preparing for national qualifiers. My goal is to help more girls discover rugby through accessible weekly clinics.",
    values: ["Women in Sport", "Grassroots Sport", "Youth Development"],
    supportGoal: "Travel • Equipment • Competition Fees",
    communityImpact:
      "Runs a weekly rugby clinic for girls aged 12–16 across Leeds.",
    role: "Individual Athlete",
    currencyCode: "GBP",
    travelAmount: 240,
    equipmentAmount: 180,
    competitionFeesAmount: 120,
    travelRaised: 160,
    equipmentRaised: 60,
    competitionFeesRaised: 0,
    photo:
      "https://images.unsplash.com/photo-1496224027003-38fc92be458c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
    createdAt: "2025-02-18T10:00:00Z",
  },
  {
    id: "demo-marcus-chen",
    slug: "marcus-chen",
    name: "Marcus Chen",
    sport: "Basketball",
    level: "Grassroots",
    location: "Birmingham, UK",
    teamClub: "Birmingham Youth Basketball Academy",
    description:
      "I coach inner-city youth basketball, creating a safe place for young people to develop confidence, discipline and leadership.",
    values: [
      "Youth Development",
      "Mental Wellbeing",
      "Inclusion & Accessibility",
    ],
    supportGoal: "Equipment • Venue/Facility • Competition Fees",
    communityImpact:
      "Coaches more than 40 young people each week, with a focus on underserved communities.",
    role: "Individual Athlete",
    currencyCode: "GBP",
    equipmentAmount: 600,
    venueFacilityAmount: 300,
    competitionFeesAmount: 180,
    equipmentRaised: 220,
    venueFacilityRaised: 80,
    competitionFeesRaised: 0,
    photo:
      "https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
    createdAt: "2025-01-24T10:00:00Z",
  },
  {
    id: "demo-amara-patel",
    slug: "amara-patel",
    name: "Amara Women's FC",
    sport: "Football",
    level: "Amateur",
    location: "Manchester, UK",
    teamClub: "Amara Women's FC",
    description:
      "A women-led football club creating pathways into organised sport for players from South Asian communities.",
    values: ["Women in Sport", "Inclusion & Accessibility", "Community Health"],
    supportGoal: "Team Equipment • Kits/Uniforms • Venue/Facility",
    communityImpact:
      "Supports 30 players and hosts regular cultural outreach sessions for families.",
    role: "Team/Club",
    currencyCode: "GBP",
    numberOfAthletes: 30,
    coachManagerName: "Amara Patel",
    teamEquipmentAmount: 750,
    kitsUniformsAmount: 900,
    venueFacilityAmount: 600,
    teamEquipmentRaised: 300,
    kitsUniformsRaised: 180,
    venueFacilityRaised: 200,
    photo:
      "https://images.unsplash.com/photo-1730382856405-98dcde2b6e4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900",
    createdAt: "2025-03-02T10:00:00Z",
  },
]

export function getDemoProfile(slug?: string) {
  return DEMO_PROFILES.find((profile) => profile.slug === slug) || null
}
