import { ReactNode } from "react"
import { Navigate } from "react-router"
import { useAuth } from "../context/AuthContext"
import { RequireAuth } from "./RequireAuth"

export function RequireAdmin({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth()

  return (
    <RequireAuth>
      {isLoading ? null : user?.app_metadata?.role === "admin" ? (
        children
      ) : (
        <Navigate to="/account" replace />
      )}
    </RequireAuth>
  )
}
