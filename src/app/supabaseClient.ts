import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { projectId, publicAnonKey } from "/utils/supabase/info"

const globalSupabase = globalThis as typeof globalThis & {
  // Kept temporarily so a client created by an older hot-reloaded module can
  // be retired before the storage-key-isolated client starts.
  __pektusSupabase?: SupabaseClient
  __pektusSupabaseV2?: SupabaseClient
}

const DEFAULT_AUTH_STORAGE_KEY = `sb-${projectId}-auth-token`
const PEKTUS_AUTH_STORAGE_KEY = `pektus-${projectId}-auth-token`

function migrateExistingSession() {
  if (typeof window === "undefined") return

  try {
    const existingSession = window.localStorage.getItem(DEFAULT_AUTH_STORAGE_KEY)
    if (
      existingSession &&
      !window.localStorage.getItem(PEKTUS_AUTH_STORAGE_KEY)
    ) {
      window.localStorage.setItem(PEKTUS_AUTH_STORAGE_KEY, existingSession)
    }
  } catch {
    // Supabase will fall back to its normal in-memory behavior when browser
    // storage is unavailable.
  }
}

migrateExistingSession()

// Retire the pre-isolation client left behind by an earlier Vite hot reload.
globalSupabase.__pektusSupabase?.auth.stopAutoRefresh()

export const supabase =
  globalSupabase.__pektusSupabaseV2 ??
  createClient(`https://${projectId}.supabase.co`, publicAnonKey, {
    auth: {
      storageKey: PEKTUS_AUTH_STORAGE_KEY,
    },
  })

globalSupabase.__pektusSupabaseV2 = supabase
