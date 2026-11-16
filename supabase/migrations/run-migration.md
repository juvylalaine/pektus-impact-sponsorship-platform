# How to Run the Database Migration

## Prerequisites

You need access to your Supabase project's SQL Editor or CLI.

## Method 1: Supabase Dashboard (Easiest)

1. **Open Supabase Dashboard**
   - Go to https://app.supabase.com
   - Select your Pektus project

2. **Navigate to SQL Editor**
   - Click "SQL Editor" in the left sidebar
   - Click "New query"

3. **Copy Migration SQL**
   - Open the file: `20260428000001_create_profiles_schema.sql`
   - Copy ALL the contents

4. **Paste and Run**
   - Paste the SQL into the SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)
   - Wait for completion (should take 5-10 seconds)

5. **Verify Success**
   - Go to "Table Editor" in the sidebar
   - You should see new tables:
     - `profiles`
     - `athlete_details`
     - `team_details`
     - `community_details`
     - `sponsors`
     - `support_interactions`

## Method 2: Supabase CLI

If you have the Supabase CLI installed:

```bash
# From project root directory
cd /workspaces/default/code

# Link to your project (first time only)
supabase link --project-ref YOUR_PROJECT_REF

# Push migrations
supabase db push

# Or run specific migration
supabase db execute < supabase/migrations/20260428000001_create_profiles_schema.sql
```

## Method 3: Manual SQL Execution (Advanced)

If you have direct database access:

```bash
# Using psql
psql "postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres" \
  -f supabase/migrations/20260428000001_create_profiles_schema.sql
```

## Verification Checklist

After running the migration, verify:

- [ ] Tables created: `profiles`, `athlete_details`, `team_details`, `community_details`, `sponsors`, `support_interactions`
- [ ] Views created: `athlete_profiles_complete`, `team_profiles_complete`, `community_profiles_complete`
- [ ] RLS policies enabled on all tables
- [ ] Triggers created for `updated_at` columns
- [ ] No error messages in SQL output

## Common Issues

### Issue: "relation already exists"
**Solution**: Tables already created. You can either:
1. Skip this migration (already done)
2. Drop tables first (warning: deletes data!):
   ```sql
   DROP TABLE IF EXISTS support_interactions CASCADE;
   DROP TABLE IF EXISTS sponsors CASCADE;
   DROP TABLE IF EXISTS community_details CASCADE;
   DROP TABLE IF EXISTS team_details CASCADE;
   DROP TABLE IF EXISTS athlete_details CASCADE;
   DROP TABLE IF EXISTS profiles CASCADE;
   ```

### Issue: "permission denied"
**Solution**: Make sure you're using the service role key or database owner credentials.

### Issue: "syntax error"
**Solution**: Make sure you copied the ENTIRE migration file, including all comments.

## After Migration

1. **Restart Edge Functions**
   - In Supabase Dashboard, go to "Edge Functions"
   - Click "Restart" on the `make-server-289cefc2` function

2. **Test Profile Creation**
   - Go to your Pektus app
   - Try creating a new profile
   - Verify it appears in the `profiles` table

3. **Monitor Logs**
   - Check Edge Function logs for any errors
   - Check database logs for query performance

## Rollback (Emergency)

If something goes wrong and you need to rollback:

```sql
-- WARNING: This deletes all data!

DROP VIEW IF EXISTS athlete_profiles_complete CASCADE;
DROP VIEW IF EXISTS team_profiles_complete CASCADE;
DROP VIEW IF EXISTS community_profiles_complete CASCADE;

DROP TABLE IF EXISTS support_interactions CASCADE;
DROP TABLE IF EXISTS sponsors CASCADE;
DROP TABLE IF EXISTS community_details CASCADE;
DROP TABLE IF EXISTS team_details CASCADE;
DROP TABLE IF EXISTS athlete_details CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

DROP FUNCTION IF EXISTS update_updated_at_column CASCADE;
```

## Next Steps

After migration is complete:
1. Test profile creation for all 3 role types
2. Test support interest submission
3. Verify data appears correctly in dashboard
4. Check that RLS policies work as expected

## Support

If you encounter issues:
1. Check Supabase logs in Dashboard
2. Review the ARCHITECTURE.md file
3. Verify your environment variables are set correctly
