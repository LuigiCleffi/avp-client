import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import type { DashboardPayload } from "@/lib/types/dashboard"

interface OverviewPageProps {
  data: DashboardPayload
}

function OverviewPage({ data }: OverviewPageProps) {
  const topSkus = data.skus.slice(0, 6)

  return (
    <div className="grid gap-4">
      <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
        <CardHeader>
          <CardTitle>Resumo Executivo</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 text-sm text-slate-700">
          <p>
            Use o menu lateral para navegar entre as paginas de Operacoes, Produtos
            e Logistica.
          </p>
          <p>
            Dados carregados: <strong>{data.orders.length}</strong> pedidos, <strong>{data.skus.length}</strong>{" "}
            SKUs e <strong>{data.freights.length}</strong> registros de frete.
          </p>
        </CardContent>
      </Card>

      <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
        <CardHeader>
          <CardTitle>SKUs em Destaque</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-900/15 bg-slate-100/75">
                <th className="px-3 py-2.5 font-semibold">SKU</th>
                <th className="px-3 py-2.5 font-semibold">Descricao</th>
                <th className="px-3 py-2.5 font-semibold">Margem</th>
              </tr>
            </thead>
            <tbody>
              {topSkus.map((sku) => (
                <tr
                  key={sku.sku}
                  className="border-b/70 border-slate-900/8 odd:bg-white even:bg-slate-50/50"
                >
                  <td className="px-3 py-2">{sku.sku}</td>
                  <td className="px-3 py-2">{sku.descricao}</td>
                  <td className="px-3 py-2">{sku.margemPercentual.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

export { OverviewPage }
