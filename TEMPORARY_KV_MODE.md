# ⚠️ TEMPORARY KV MODE ACTIVE

Your app is currently using the **KV store** because Supabase PostgreSQL is down.

## What happened

Your Supabase database at `zkvgkrrplevjqfmmezna.supabase.co` is offline (Error 521).

**Most likely cause**: Your Supabase project is paused (free tier auto-pauses after 1 week of inactivity).

## How to restore Supabase

1. Go to https://app.supabase.com
2. Select your project
3. If it shows "PAUSED", click **"Resume"** or **"Restore"**
4. Wait 2-3 minutes for it to start

## After Supabase is restored

Once your Supabase project is back online:

### 1. Run the database migration

Follow the instructions in `RUN_THIS_FIRST.md`:
- Open Supabase Dashboard → SQL Editor
- Copy all SQL from `supabase/migrations/20260428000001_create_profiles_schema.sql`
- Paste and run
- Verify 6 tables are created

### 2. Switch back to PostgreSQL

Uncomment this line in `supabase/functions/server/index.tsx`:
```typescript
// Change from:
import * as kv from "./kv_store.tsx";

// Back to:
import * as db from "./database.tsx";
```

Then revert all the database operations (or I can help you do this).

### 3. Restart your edge function

- Go to Supabase Dashboard → Edge Functions
- Find `make-server-289cefc2`
- Click "..." → "Restart"

---

## Why switch back to PostgreSQL?

The KV store is temporary. The PostgreSQL database has:
- ✅ Normalized schema (better data structure)
- ✅ Foreign key relationships
- ✅ Row Level Security
- ✅ Better performance with indexes
- ✅ Ready for dashboards and analytics
- ✅ Scalable for growth

---

**Your app works NOW with KV store** - but when you're ready, restore Supabase and switch to the production-ready PostgreSQL architecture.
