# Deploying the Pektus Supabase backend

The Community page needs the current Edge Function to show live counts safely.
The old deployed function must also be replaced because its administrative
pilot and sponsor routes are publicly readable.

## What to open

1. **A terminal in the Pektus project folder**
   - This is the folder containing `package.json`, `src`, and `supabase`.
2. **Supabase Dashboard in a browser**
   - Open the Pektus project with reference `zkvgkrrplevjqfmmezna`.
3. **This guide**
   - `docs/supabase-deployment.md`

## Confirm that you have the current files

From the terminal, run:

```bash
ls package.json
ls supabase/functions/make-server-289cefc2/index.ts
ls supabase/functions/server/index.tsx
ls supabase/functions/server/database.tsx
```

All four commands must print a filename. If a file is missing, the local copy
is older than the Make workspace and must be updated before deployment.

## Sign in

Run:

```bash
npx supabase login
```

When asked, paste a Supabase personal access token. Create one in:

**Supabase Dashboard → Account → Access Tokens**

Do not place this token in source code or a browser environment variable.

## Deploy everything

Run this one command from the repository root:

```bash
pnpm deploy:supabase
```

The script will:

1. Deploy `make-server-289cefc2`.
2. Link the Pektus Supabase project.
3. Apply pending database migrations.
4. Verify counts and protected routes.

Supabase may request the project's database password during the migration
step. Find or reset it under:

**Supabase Dashboard → Project Settings → Database**

## Expected verification

The final output must show every check as `true`:

```json
{
  "checks": {
    "health": true,
    "community": true,
    "privatePilotRecordsBlocked": true,
    "privateSponsorRecordsBlocked": true,
    "publishedProfiles": true
  }
}
```

It will also print aggregate Community counts. It never prints signup names,
emails, consent data, or sponsor records.

## Verify in the Supabase browser

Open:

**Supabase Dashboard → Edge Functions → make-server-289cefc2**

Confirm the function's updated time matches the deployment.

Then open:

**Supabase Dashboard → Database → Migrations**

Confirm the latest Pektus migrations have been applied.

## Verify in the app

1. Reload `/community`.
2. Confirm Founding Contributors and Athletes are numbers, not dashes.
3. Confirm Sponsors shows the total sponsor signups.
4. Submit only test records if you have permission to create test data.
5. Delete test records from Supabase after verification.

## Run verification again

At any time:

```bash
pnpm verify:supabase
```

If `community` is false or returns 404, the old function is still deployed.
If either privacy check is false, do not treat the deployment as complete.
