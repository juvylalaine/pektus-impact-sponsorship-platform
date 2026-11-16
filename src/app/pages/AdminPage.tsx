import { useEffect, useMemo, useState } from "react"
import {
  Activity,
  Database,
  Mail,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react"
import { projectId } from "/utils/supabase/info"
import { useAuth } from "../context/AuthContext"
import { useSEO } from "../utils/seo"

type AdminData = {
  sponsors: any[]
  signups: any[]
  subscriptions: any[]
  resources: any[]
  interactions: any[]
}

const EMPTY: AdminData = {
  sponsors: [],
  signups: [],
  subscriptions: [],
  resources: [],
  interactions: [],
}
const BASE = `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2`

export function AdminPage() {
  const { session } = useAuth()
  const [data, setData] = useState<AdminData>(EMPTY)
  const [active, setActive] = useState<keyof AdminData>("interactions")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useSEO({
    title: "Administration",
    description: "Restricted Pektus operational administration.",
    noIndex: true,
  })

  const load = async () => {
    if (!session) return
    setLoading(true)
    setError("")
    const headers = { Authorization: `Bearer ${session.access_token}` }
    const endpoints: Record<keyof AdminData, string> = {
      sponsors: "/sponsors",
      signups: "/pilot-signups",
      subscriptions: "/email-subscriptions",
      resources: "/resource-requests",
      interactions: "/admin/support-interactions",
    }
    try {
      const entries = await Promise.all(
        Object.entries(endpoints).map(async ([key, path]) => {
          const response = await fetch(`${BASE}${path}`, { headers })
          const result = await response.json()
          if (!response.ok || !result.success)
            throw new Error(
              result.error || "Unable to load administration data",
            )
          const value =
            result[
              key === "signups"
                ? "signups"
                : key === "subscriptions"
                  ? "subscriptions"
                  : key === "resources"
                    ? "requests"
                    : key
            ] || []
          return [key, value]
        }),
      )
      setData(Object.fromEntries(entries) as AdminData)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load administration data",
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [session?.access_token])

  const metrics = [
    { icon: Users, value: data.signups.length, label: "Pilot signups" },
    {
      icon: ShieldCheck,
      value: data.sponsors.length,
      label: "Sponsor records",
    },
    {
      icon: Activity,
      value: data.interactions.length,
      label: "Support interests",
    },
    {
      icon: Mail,
      value: data.subscriptions.length,
      label: "Email subscribers",
    },
  ]

  const rows = useMemo(() => data[active], [active, data])
  const labels: Record<keyof AdminData, string> = {
    interactions: "Support activity",
    sponsors: "Sponsors",
    signups: "Pilot signups",
    subscriptions: "Subscriptions",
    resources: "Resource requests",
  }

  const rowSummary = (row: any) => {
    if (active === "interactions")
      return {
        title: `${row.category || "Support"} · £${row.amount || 0}`,
        meta: row.status || "pending",
        detail: row.created_at,
      }
    if (active === "sponsors")
      return {
        title: row.organization_name || row.name || "Sponsor",
        meta: row.sponsor_type || "supporter",
        detail: row.status,
      }
    if (active === "signups")
      return {
        title: row.full_name || "Pilot participant",
        meta: row.stakeholder || row.role,
        detail: row.created_at,
      }
    if (active === "subscriptions")
      return {
        title: row.email || "Subscriber",
        meta: row.source || "website",
        detail: row.created_at,
      }
    return {
      title: row.resource_title || row.title || "Resource request",
      meta: row.status || "pending",
      detail: row.submittedAt,
    }
  }

  return (
    <div className="min-h-screen bg-[#080811] pb-24 pt-24 text-white">
      <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <div className="flex flex-col gap-5 border-b border-white/8 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-300">
              <ShieldCheck className="size-4" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
                Restricted administration
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Pektus operations
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/45">
              A privacy-conscious overview of live operational records. Access
              is controlled by server-verified administrator metadata.
            </p>
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-bold text-white/70 hover:bg-white/8"
          >
            <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />{" "}
            Refresh
          </button>
        </div>

        <div className="grid gap-4 py-8 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/8 bg-white/[0.035] p-5"
            >
              <Icon className="size-5 text-[#a78bfa]" />
              <p className="mt-5 text-3xl font-extrabold">
                {loading ? "—" : value}
              </p>
              <p className="mt-1 text-xs text-white/35">{label}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/8 bg-[#11111f]">
          <div className="flex flex-col gap-4 border-b border-white/8 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-bold">{labels[active]}</p>
              <p className="mt-1 text-xs text-white/35">
                Only operationally necessary fields are shown.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(labels) as keyof AdminData[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    active === key
                      ? "bg-[#7c3aed] text-white"
                      : "bg-white/5 text-white/45 hover:text-white"
                  }`}
                >
                  {labels[key]}
                </button>
              ))}
            </div>
          </div>

          {error ? (
            <div className="p-10 text-center">
              <Database className="mx-auto size-6 text-red-300" />
              <p className="mt-3 font-semibold text-red-200">{error}</p>
              <p className="mt-2 text-xs text-white/35">
                Confirm the database migration and Edge Function deployment are
                complete.
              </p>
            </div>
          ) : loading ? (
            <div className="space-y-3 p-5">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-white/5"
                />
              ))}
            </div>
          ) : rows.length === 0 ? (
            <div className="p-12 text-center text-sm text-white/35">
              No records in this category.
            </div>
          ) : (
            <div className="divide-y divide-white/6">
              {rows.slice(0, 100).map((row, index) => {
                const summary = rowSummary(row)
                return (
                  <div
                    key={row.id || index}
                    className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-center"
                  >
                    <p className="text-sm font-semibold text-white/85">
                      {summary.title}
                    </p>
                    <span className="w-fit rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/45">
                      {summary.meta}
                    </span>
                    <p className="text-xs text-white/25">
                      {summary.detail
                        ? new Date(summary.detail).toLocaleDateString("en-GB")
                        : "—"}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
