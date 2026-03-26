import { FreightComparison } from "@/components/molecules/freight-comparison"
import { PendingStatus } from "@/components/molecules/pending-status"
import type { FreightRecord, PendingSkuRecord } from "@/lib/types/dashboard"

function LogisticaSection({
  freights,
  pendingSkus,
}: {
  freights: FreightRecord[]
  pendingSkus: PendingSkuRecord[]
}) {
  return (
    <section className="grid gap-4" aria-labelledby="logistica-title">
      <h2
        id="logistica-title"
        className="text-left text-2xl font-semibold tracking-tight text-slate-900"
      >
        Gestão de Logística
      </h2>
      <FreightComparison freights={freights} />
      <PendingStatus pendingSkus={pendingSkus} />
    </section>
  )
}

export { LogisticaSection }
