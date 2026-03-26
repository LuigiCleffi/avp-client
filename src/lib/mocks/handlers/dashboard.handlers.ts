import { http, HttpResponse } from "msw"

import { buildDashboardPayload } from "@/lib/mocks/factories/dashboard.factory"

export const dashboardHandlers = [
  http.get("/api/dashboard", () => {
    return HttpResponse.json(buildDashboardPayload(), { status: 200 })
  }),
]
