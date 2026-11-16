import fs from "node:fs"

const info = fs.readFileSync("utils/supabase/info.tsx", "utf8")
const projectId = info.match(/projectId\s*=\s*["']([^"']+)/)?.[1]
const publicAnonKey = info.match(/publicAnonKey\s*=\s*["']([^"']+)/)?.[1]

if (!projectId || !publicAnonKey) {
  throw new Error("Supabase public configuration was not found.")
}

const base = `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2`

async function request(path) {
  const response = await fetch(`${base}/${path}`, {
    headers: { Authorization: `Bearer ${publicAnonKey}` },
  })
  const text = await response.text()
  let body = null
  try {
    body = JSON.parse(text)
  } catch {
    // Status checks below still provide a safe, useful deployment result.
  }
  return { response, body }
}

const [health, community, pilotSignups, sponsors, athletes] =
  await Promise.all([
    request("health"),
    request("community"),
    request("pilot-signups"),
    request("sponsors"),
    request("athletes"),
  ])

const checks = {
  health: health.response.ok && health.body?.status === "ok",
  community:
    community.response.ok &&
    community.body?.success === true &&
    Number.isFinite(community.body?.stats?.foundingContributors) &&
    Number.isFinite(community.body?.stats?.athletes) &&
    Number.isFinite(community.body?.stats?.sponsors),
  privatePilotRecordsBlocked: pilotSignups.response.status === 403,
  privateSponsorRecordsBlocked: sponsors.response.status === 403,
  publishedProfiles:
    athletes.response.ok && athletes.body?.success === true,
}

console.log(
  JSON.stringify(
    {
      checks,
      communityStats: checks.community ? community.body.stats : null,
      publicSponsorProfiles:
        checks.community && Array.isArray(community.body.sponsors)
          ? community.body.sponsors.length
          : null,
    },
    null,
    2,
  ),
)

if (Object.values(checks).some((passed) => !passed)) {
  console.error(
    "Supabase verification failed. Review the failed checks above before using the live app.",
  )
  process.exit(1)
}

console.log("Supabase deployment verification passed.")
