import { setupWorker } from "msw/browser"

import { dashboardHandlers } from "@/lib/mocks/handlers/dashboard.handlers"

export const worker = setupWorker(...dashboardHandlers)
