import type { DashboardPayload } from "@/lib/types/dashboard"

export async function fetchDashboardData(): Promise<DashboardPayload> {
  const response = await fetch("/api/dashboard")

  if (!response.ok) {
    throw new Error("Nao foi possivel carregar os dados do dashboard.")
  }

  return (await response.json()) as DashboardPayload
}
