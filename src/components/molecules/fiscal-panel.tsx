import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import type { OrderRecord } from "@/lib/types/dashboard"

function FiscalPanel({ orders }: { orders: OrderRecord[] }) {
  const sample = orders.slice(0, 8)

  return (
    <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
      <CardHeader>
        <CardTitle>Visualização Fiscal (Nr NF, Nr CTE, Chave NF)</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-900/15 bg-slate-100/75">
              <th className="px-3 py-2.5 font-semibold">Pedido</th>
              <th className="px-3 py-2.5 font-semibold">Nr NF</th>
              <th className="px-3 py-2.5 font-semibold">Nr CTE</th>
              <th className="px-3 py-2.5 font-semibold">Chave NF</th>
            </tr>
          </thead>
          <tbody>
            {sample.map((order) => (
              <tr
                key={order.id}
                className="border-b/70 border-slate-900/8 odd:bg-white even:bg-slate-50/50"
              >
                <td className="px-3 py-2">{order.id}</td>
                <td className="px-3 py-2">{order.nrNF}</td>
                <td className="px-3 py-2">{order.nrCTE}</td>
                <td className="px-3 py-2 font-mono text-xs">{order.chaveNF}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

export { FiscalPanel }
