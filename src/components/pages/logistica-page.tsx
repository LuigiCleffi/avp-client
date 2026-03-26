import { LogisticaSection } from "@/components/organisms/logistica-section"
import type { FreightRecord, PendingSkuRecord } from "@/lib/types/dashboard"

interface LogisticaPageProps {
  freights: FreightRecord[]
  pendingSkus: PendingSkuRecord[]
}

function LogisticaPage({ freights, pendingSkus }: LogisticaPageProps) {
  return <LogisticaSection freights={freights} pendingSkus={pendingSkus} />
}

export { LogisticaPage }
