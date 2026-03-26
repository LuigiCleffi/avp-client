import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import { SkuMarginScatter } from "@/components/molecules/sku-margin-scatter"
import type { SKURecord } from "@/lib/types/dashboard"

function ProdutosSection({ skus }: { skus: SKURecord[] }) {
  const sample = skus.slice(0, 8)

  return (
    <section className="grid gap-4" aria-labelledby="produtos-title">
      <h2
        id="produtos-title"
        className="text-left text-2xl font-semibold tracking-tight text-slate-900"
      >
        Módulo de Produtos (SKUs)
      </h2>

      <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
        <CardHeader>
          <CardTitle>Cadastro Técnico</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-900/15 bg-slate-100/70">
                <th className="px-3 py-2.5 font-semibold">SKU</th>
                <th className="px-3 py-2.5 font-semibold">Origem</th>
                <th className="px-3 py-2.5 font-semibold">Custo Unitário</th>
                <th className="px-3 py-2.5 font-semibold">Alíquota ICMS Entrada</th>
              </tr>
            </thead>
            <tbody>
              {sample.map((sku) => (
                <tr key={sku.sku} className="border-b/70 border-slate-900/8 odd:bg-white even:bg-slate-50/50">
                  <td className="px-3 py-2">{sku.sku}</td>
                  <td className="px-3 py-2">{sku.origem ?? "Pendente"}</td>
                  <td className="px-3 py-2">
                    {sku.custoUnitario === null
                      ? "Pendente"
                      : `R$ ${sku.custoUnitario.toFixed(2)}`}
                  </td>
                  <td className="px-3 py-2">
                    {sku.aliquotaIcmsEntrada === null
                      ? "Pendente"
                      : `${sku.aliquotaIcmsEntrada.toFixed(2)}%`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <SkuMarginScatter skus={skus} />
    </section>
  )
}

export { ProdutosSection }
