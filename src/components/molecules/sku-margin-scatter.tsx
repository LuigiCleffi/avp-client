import type { ApexOptions } from "apexcharts"

import { Chart } from "@/components/atoms/chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import type { SKURecord } from "@/lib/types/dashboard"

function SkuMarginScatter({ skus }: { skus: SKURecord[] }) {
  const points = skus.slice(0, 25).map((sku, index) => ({
    x: index + 1,
    y: Number(sku.margemPercentual.toFixed(2)),
  }))

  const options: ApexOptions = {
    chart: { toolbar: { show: false }, zoom: { enabled: false } },
    xaxis: { title: { text: "SKU (amostra)" } },
    yaxis: { title: { text: "Margem (%)" } },
    tooltip: {
      y: {
        formatter(value) {
          return `${value.toFixed(2)}%`
        },
      },
    },
  }

  return (
    <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
      <CardHeader>
        <CardTitle>Análise de SKU: Dispersão de Margem</CardTitle>
      </CardHeader>
      <CardContent>
        <Chart
          type="scatter"
          height={300}
          options={options}
          series={[{ name: "Margem por SKU", data: points }]}
        />
      </CardContent>
    </Card>
  )
}

export { SkuMarginScatter }
