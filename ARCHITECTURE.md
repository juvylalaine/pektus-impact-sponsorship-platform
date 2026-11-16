# Pektus Platform Architecture

## Overview

Pektus is an impact sponsorship platform connecting athletes, teams, and community programmes with sponsors through value-based matching.

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase Edge Functions (Deno + Hono)
- **Database**: Supabase PostgreSQL
- **Routing**: React Router v7
- **Build**: Vite

## Architecture Principles

1. **Normalized Data Structure** - Separate tables for different entity types
2. **Type Safety** - Full TypeScript coverage from DB to UI
3. **Scalability** - Designed to support millions of profiles and interactions
4. **Security** - Row Level Security (RLS) at database level
5. **Clean Code** - Consistent naming, reusable components, readable structure

---

## Database Schema

### Entity Relationship Diagram

```
┌─────────────────┐
│    profiles     │  (Main table for all profile types)
│─────────────────│
│ id (PK)         │
│ slug (UNIQUE)   │
│ role_type       │  ─────┬──── 'athlete' ──→ athlete_details
│ name            │       ├──── 'team' ──────→ team_details
│ email           │       └──── 'community' ─→ community_details
│ ...             │
└─────────────────┘
        │
        │ (1:Many)
        ↓
┌──────────────────────┐
│ support_interactions │
│──────────────────────│
│ id (PK)              │
│ profile_id (FK)      │
│ sponsor_id (FK)      │
│ amount               │
│ category             │
│ status               │
└──────────────────────┘
```

### Core Tables

#### 1. `profiles`
Central table for all profile types (athletes, teams, communities).

**Key Fields**:
- `id` - UUID primary key
- `slug` - Unique URL-friendly identifier (e.g., `sarah-johnson`)
- `role_type` - ENUM: `athlete`, `team`, `community`
- `impact_areas` - Array of selected causes
- `status` - ENUM: `active`, `pending`, `suspended`, `archived`

**Indexes**:
- `role_type`, `slug`, `status`, `created_at`
- GIN index on `impact_areas` for fast array searches

#### 2. `athlete_details` / `team_details` / `community_details`
Role-specific tables linked 1:1 with profiles.

**Purpose**: Keep the schema normalized while allowing role-specific fields

**Example (athlete_details)**:
```sql
- travel_amount / travel_raised
- equipment_amount / equipment_raised
- training_nutrition_amount / training_nutrition_raised
- competition_fees_amount / competition_fees_raised
```

#### 3. `sponsors`
Organizations and individuals providing support.

#### 4. `support_interactions`
Tracks all sponsor-profile interactions.

**Interaction Types**:
- `interest` - Initial expression of support
- `committed` - Formal commitment made
- `completed` - Support delivered

---

## Backend Structure

### File Organization

```
supabase/
├── functions/
│   └── server/
│       ├── index.tsx          # Main API routes
│       ├── database.tsx       # Database operations
│       └── kv_store.tsx       # Legacy KV (protected)
└── migrations/
    ├── README.md              # Migration guide
    └── 20260428000001_create_profiles_schema.sql
```

### API Endpoints

All endpoints prefixed with `/make-server-289cefc2/`

#### Profiles

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/athletes` | Get all profiles (athletes, teams, communities) |
| POST | `/athletes` | Create new profile |
| GET | `/athletes/:id` | Get profile by ID |

#### Support Interactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/support-interest` | Submit support interest |
| GET | `/support-interests/:athleteId` | Get interactions for profile |
| GET | `/timeline/:athleteId` | Get timeline of interactions |

#### Sponsors

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/sponsors` | Create sponsor |
| GET | `/sponsors` | Get all sponsors |

### Database Module (`database.tsx`)

Provides type-safe database operations:

```typescript
import * as db from "./database.tsx";

// Create profile
const profile = await db.createProfile(profileData, roleDetails);

// Get all profiles
const profiles = await db.getAllProfiles();

// Get by slug
const profile = await db.getProfileBySlug("sarah-johnson");

// Create support interaction
const interaction = await db.createSupportInteraction(data);
```

---

## Frontend Structure

### File Organization

```
src/
├── app/
│   ├── App.tsx                # Root component
│   ├── routes.tsx             # Route definitions
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── AthleteProfileScreen.tsx  # Profile creation form
│   │   ├── AthleteProfileView.tsx    # Profile display
│   │   └── ...
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AthletesPage.tsx
│   │   └── ...
│   └── layouts/
│       └── RootLayout.tsx
├── types/
│   └── database.types.ts      # TypeScript types
└── utils/
    └── currency.tsx
```

### Routing Structure

```
/                           # Homepage
/athlete                    # Profile creation form
/athlete/dashboard          # Athlete dashboard
/sponsor                    # Public sponsor page
/sponsor/dashboard          # Sponsor dashboard
/resources                  # Resources page

# Dynamic profile routes (role-specific):
/a/:slug                    # Individual athlete profile
/t/:slug                    # Team/club profile
/c/:slug                    # Community programme profile
```

### Type System

All database types are defined in `src/types/database.types.ts`:

```typescript
// Core types
export interface Profile { ... }
export interface AthleteDetails { ... }
export interface TeamDetails { ... }
export interface CommunityDetails { ... }

// Complete profile types
export interface AthleteProfileComplete extends Profile {
  role_type: 'athlete';
  athlete_details: AthleteDetails;
}

// API types
export interface CreateProfileRequest { ... }
export interface ApiResponse<T> { ... }
```

---

## Data Flow

### Profile Creation Flow

```
1. User fills form in AthleteProfileScreen
   ↓
2. Frontend validates and transforms data
   ↓
3. POST /athletes with profile data + role-specific details
   ↓
4. Backend receives request in index.tsx
   ↓
5. database.createProfile() inserts into profiles + {role}_details tables
   ↓
6. Returns created profile
   ↓
7. Frontend navigates to /{role-prefix}/{slug}
```

### Support Interest Flow

```
1. Sponsor clicks "Support" on profile
   ↓
2. POST /support-interest with {profile_id, amount, category, ...}
   ↓
3. Backend creates row in support_interactions table
   ↓
4. Returns confirmation
   ↓
5. Frontend shows success message
```

---

## Security

### Row Level Security (RLS)

All tables have RLS enabled:

**Profiles**:
- Public: Can read `active` + `visible` profiles
- Service Role: Full access

**Detail Tables**:
- Public: Can read if parent profile is visible
- Service Role: Full access

**Sponsors & Interactions**:
- Public: No access
- Service Role: Full access

### Authentication

- Backend uses **Service Role Key** to bypass RLS
- Frontend uses **Anon Key** for read-only operations
- All writes go through authenticated backend endpoints

---

## Naming Conventions

### Database
- **Tables**: `snake_case` plural (e.g., `profiles`, `athlete_details`)
- **Columns**: `snake_case` (e.g., `role_type`, `impact_areas`)
- **Enums**: lowercase (e.g., `'athlete'`, `'active'`)

### Backend
- **Functions**: `camelCase` (e.g., `createProfile`)
- **Variables**: `camelCase` (e.g., `profileData`)
- **Interfaces**: `PascalCase` (e.g., `CreateProfileData`)

### Frontend
- **Components**: `PascalCase` (e.g., `AthleteProfileScreen`)
- **Files**: `PascalCase.tsx` (e.g., `Header.tsx`)
- **Props**: `camelCase` (e.g., `onSubmit`)

---

## Scalability Considerations

### Database
- ✅ Indexed foreign keys for fast joins
- ✅ Separate tables for role-specific data (prevents column bloat)
- ✅ GIN indexes on array fields for fast filtering
- ✅ Timestamped records for audit trails

### API
- ✅ Stateless edge functions (horizontal scaling)
- ✅ Connection pooling via Supabase
- ✅ Prepared statements for query optimization

### Frontend
- ✅ React Router for code splitting
- ✅ Lazy loading of components
- ✅ Optimized bundle size with Vite

---

## Future Enhancements

### Phase 1: Current
- ✅ Profile creation for 3 role types
- ✅ Support interest tracking
- ✅ Basic sponsor signup

### Phase 2: Matching & Discovery
- [ ] Advanced filtering by impact areas
- [ ] Sponsor-profile matching algorithm
- [ ] Search functionality

### Phase 3: Engagement
- [ ] In-app messaging
- [ ] Support status tracking
- [ ] Impact reporting dashboard

### Phase 4: Analytics
- [ ] Admin dashboard with metrics
- [ ] Support analytics
- [ ] Impact measurement tools

### Phase 5: Scale
- [ ] Multi-region deployment
- [ ] Real-time notifications
- [ ] Mobile apps

---

## Development Guide

### Running Locally

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Run Supabase functions locally
supabase functions serve
```

### Database Changes

1. Create new migration file in `supabase/migrations/`
2. Follow naming: `YYYYMMDDHHMMSS_description.sql`
3. Test migration locally
4. Apply via `supabase db push`

### Adding New Features

1. **Database**: Add tables/columns in migration
2. **Types**: Update `database.types.ts`
3. **Backend**: Add database functions in `database.tsx`
4. **API**: Add routes in `index.tsx`
5. **Frontend**: Create/update components

---

## Support

For questions or contributions:
- Review this architecture doc
- Check migration README in `supabase/migrations/`
- Review type definitions in `src/types/`
