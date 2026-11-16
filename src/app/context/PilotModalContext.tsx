import {
  createContext,
  useContext,
  useState,
  ReactNode,
  startTransition,
} from "react"
import { PilotSignupModal } from "../components/PilotSignupModal"

interface PilotModalContextType {
  openPilotModal: (preselectedStakeholder?: string) => void
}

const PilotModalContext = createContext<PilotModalContextType | null>(null)

const FALLBACK: PilotModalContextType = { openPilotModal: () => {} }

export function usePilotModal() {
  return useContext(PilotModalContext) ?? FALLBACK
}

export function PilotModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialStakeholder, setInitialStakeholder] = useState("")

  const openPilotModal = (stakeholder = "") => {
    startTransition(() => {
      setInitialStakeholder(stakeholder)
      setIsOpen(true)
    })
  }

  return (
    <PilotModalContext.Provider value={{ openPilotModal }}>
      {children}
      {isOpen && (
        <PilotSignupModal
          initialStakeholder={initialStakeholder}
          onClose={() => setIsOpen(false)}
        />
      )}
    </PilotModalContext.Provider>
  )
}
