# Pektus Database Migrations

This directory contains SQL migrations for the Pektus Impact Sponsorship Platform.

## Database Structure

The database uses a **normalized relational structure** with separate tables for different profile types:

### Core Tables

#### `profiles`
Main table containing shared data across all profile types (athletes, teams, communities).
- **Primary Key**: `id` (UUID)
- **Unique**: `slug` (for profile URLs)
- **Role Type**: Determines which detail table to use (`athlete`, `team`, or `community`)

#### `athlete_details`
Athlete-specific information and support goals.
- **Primary Key**: `profile_id` (references `profiles.id`)
- Contains: travel, equipment, training/nutrition, competition fees, venue/facility amounts

#### `team_details`
Team/club-specific information and support goals.
- **Primary Key**: `profile_id` (references `profiles.id`)
- Contains: number of athletes, team equipment, group travel, kits/uniforms, coaching costs

#### `community_details`
Community programme-specific information and support goals.
- **Primary Key**: `profile_id` (references `profiles.id`)
- Contains: target group, participants, venue rental, coaching sessions, programme delivery

#### `sponsors`
Organizations and individuals providing sponsorship support.
- **Primary Key**: `id` (UUID)
- Contains: contact info, preferences, budget range

#### `support_interactions`
Tracks sponsor interest and support commitments.
- **Primary Key**: `id` (UUID)
- **Foreign Keys**: `profile_id`, `sponsor_id`
- Tracks: amount, category, status, timestamps

## Running Migrations

### Option 1: Using Supabase CLI (Recommended)

```bash
# Install Supabase CLI if you haven't already
npm install -g supabase

# Link to your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

### Option 2: Manual SQL Execution

1. Go to your Supabase Dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `20260428000001_create_profiles_schema.sql`
4. Paste and execute

### Option 3: Using the Supabase API

```typescript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Read migration file
const migrationSQL = await Deno.readTextFile('./migrations/20260428000001_create_profiles_schema.sql')

// Execute migration
await supabase.rpc('exec_sql', { sql: migrationSQL })
```

## Security

### Row Level Security (RLS)

All tables have RLS enabled with the following policies:

- **Public Read**: Active and visible profiles are viewable by everyone
- **Service Role**: Full access for backend operations
- **Sponsors/Interactions**: Only accessible via service role

### Authentication

The backend uses the **service role key** to bypass RLS for all CRUD operations. Frontend access is read-only for public profiles.

## Views

The migration creates helpful views for querying complete profiles:

- `athlete_profiles_complete` - Athletes with their details joined
- `team_profiles_complete` - Teams with their details joined
- `community_profiles_complete` - Communities with their details joined

### Example Usage

```sql
-- Get all athlete profiles with details
SELECT * FROM athlete_profiles_complete WHERE status = 'active';

-- Get all profiles needing equipment support
SELECT * FROM athlete_profiles_complete 
WHERE equipment_amount > 0 
AND equipment_raised < equipment_amount;
```

## Indexes

Performance indexes are automatically created on:

- `profiles.role_type`
- `profiles.slug`
- `profiles.status`
- `profiles.created_at`
- `profiles.impact_areas` (GIN index for array searches)
- `support_interactions.profile_id`
- `support_interactions.sponsor_id`
- `support_interactions.status`

## Automatic Timestamps

All tables have `created_at` and `updated_at` timestamps that are automatically managed via triggers.

## Migration Rollback

To rollback this migration:

```sql
-- Drop all views
DROP VIEW IF EXISTS athlete_profiles_complete CASCADE;
DROP VIEW IF EXISTS team_profiles_complete CASCADE;
DROP VIEW IF EXISTS community_profiles_complete CASCADE;

-- Drop all tables (cascade removes foreign key dependencies)
DROP TABLE IF EXISTS support_interactions CASCADE;
DROP TABLE IF EXISTS sponsors CASCADE;
DROP TABLE IF EXISTS community_details CASCADE;
DROP TABLE IF EXISTS team_details CASCADE;
DROP TABLE IF EXISTS athlete_details CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Drop trigger function
DROP FUNCTION IF EXISTS update_updated_at_column CASCADE;
```

## Data Migration from KV Store

If you have existing data in the KV store, you'll need to migrate it:

1. **Export existing data** from KV store
2. **Transform** to match new schema
3. **Import** into new tables

Example migration script:

```typescript
// Fetch all KV data
const athletes = await kv.getByPrefix("athlete:");
const teams = await kv.getByPrefix("team:");
const communities = await kv.getByPrefix("community:");

// Transform and insert
for (const athlete of athletes) {
  await supabase.from('profiles').insert({
    slug: athlete.slug,
    role_type: 'athlete',
    name: athlete.name,
    // ... other fields
  });
  
  await supabase.from('athlete_details').insert({
    profile_id: /* profile id from above */,
    travel_amount: athlete.travel_amount,
    // ... other fields
  });
}
```

## Support

For questions or issues with migrations:
- Check Supabase logs in the Dashboard
- Review the migration file for SQL syntax errors
- Ensure you have the necessary permissions (service role key)
