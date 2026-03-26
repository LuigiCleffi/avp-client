import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import type { PendingSkuRecord } from "@/lib/types/dashboard"

function PendingStatus({ pendingSkus }: { pendingSkus: PendingSkuRecord[] }) {
  return (
    <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
      <CardHeader>
        <CardTitle>Status de Pendências</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 text-left text-sm">
          {pendingSkus.slice(0, 12).map((item) => (
            <li
              key={item.sku}
              className="rounded-md border border-slate-900/15 bg-slate-50/85 px-3 py-2"
            >
              <strong>{item.sku}</strong> - faltando: {item.missingFields.join(", ")}
            </li>
          ))}
          {pendingSkus.length === 0 ? (
            <li className="rounded-md border border-slate-900/15 bg-slate-50/85 px-3 py-2">
              Nenhuma pendência crítica encontrada.
            </li>
          ) : null}
        </ul>
      </CardContent>
    </Card>
  )
}

export { PendingStatus }
