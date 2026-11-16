#!/usr/bin/env bash
set -euo pipefail

PROJECT_REF="zkvgkrrplevjqfmmezna"
FUNCTION_NAME="make-server-289cefc2"

[[ -f "supabase/functions/${FUNCTION_NAME}/index.ts" ]] || {
  echo "Run this command from the Pektus repository root (the folder containing package.json)." >&2
  exit 1
}

echo "Deploying ${FUNCTION_NAME} to Supabase..."
npx --yes supabase@latest functions deploy "${FUNCTION_NAME}" \
  --project-ref "${PROJECT_REF}"

echo "Linking the database project..."
npx --yes supabase@latest link --project-ref "${PROJECT_REF}"

echo "Applying pending database migrations..."
npx --yes supabase@latest db push

echo "Verifying live endpoints..."
node scripts/verify-supabase-deployment.mjs
