import { useEffect } from "react"
import { PilotHomePage } from "./PilotHomePage"
import { usePilotModal } from "../context/PilotModalContext"

export function PilotPage() {
  const { openPilotModal } = usePilotModal()

  useEffect(() => {
    // Small delay so the page renders first, then modal opens
    const t = setTimeout(() => openPilotModal(), 100)
    return () => clearTimeout(t)
  }, [])

  return <PilotHomePage />
}
