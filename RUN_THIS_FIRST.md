# ⚠️ IMPORTANT: Run Database Migration First

## The Error You're Seeing

```
Error: Could not find the table 'public.profiles' in the schema cache
```

**This means the database tables haven't been created yet.**

---

## ✅ Quick Fix (2 minutes)

### Step 1: Open Supabase Dashboard

1. Go to https://app.supabase.com
2. Select your Pektus project
3. Click **"SQL Editor"** in the left sidebar

### Step 2: Run the Migration

1. Click **"New query"** button
2. Copy **ALL** the SQL from this file:
   ```
   supabase/migrations/20260428000001_create_profiles_schema.sql
   ```
3. Paste it into the SQL Editor
4. Click **"Run"** (or press Cmd/Ctrl + Enter)
5. Wait ~10 seconds for completion

### Step 3: Verify Success

Go to **"Table Editor"** in the sidebar. You should see these new tables:
- ✅ profiles
- ✅ athlete_details
- ✅ team_details
- ✅ community_details
- ✅ sponsors
- ✅ support_interactions

### Step 4: Restart Your Edge Function

1. Go to **"Edge Functions"** in the sidebar
2. Find `make-server-289cefc2`
3. Click the **"..."** menu
4. Click **"Restart"**

### Step 5: Test!

Now try creating a profile again. It should work! 🎉

---

## Alternative: Copy-Paste Ready SQL

If you want to copy the SQL directly, here it is (also in the migration file):

<details>
<summary>Click to expand SQL (2000+ lines)</summary>

```sql
-- Just copy everything from:
supabase/migrations/20260428000001_create_profiles_schema.sql
```

</details>

---

## What This Migration Does

✅ Creates 6 database tables with proper relationships
✅ Adds indexes for fast queries
✅ Implements Row Level Security (RLS) for data protection
✅ Sets up automatic timestamp updates
✅ Creates helper views for complex queries

---

## After Running Migration

Your app will:
- ✅ Create profiles for athletes, teams, and communities
- ✅ Store data in normalized PostgreSQL tables
- ✅ Support sponsor interactions
- ✅ Be ready for dashboards and analytics

---

## Need Help?

If you encounter errors:
1. Make sure you copied the **entire** SQL file
2. Check Supabase logs for specific error messages
3. Ensure you have the correct project selected
4. Try running the SQL in smaller sections if it times out

---

## Verification Command

After running the migration, you can verify with this SQL query:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'athlete_details', 'team_details', 'community_details', 'sponsors', 'support_interactions');
```

You should see all 6 tables listed.

---

**Once complete, your Pektus app will work perfectly!** 🚀
