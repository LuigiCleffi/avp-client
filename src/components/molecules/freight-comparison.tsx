import type { ApexOptions } from "apexcharts"

import { Chart } from "@/components/atoms/chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import type { FreightRecord } from "@/lib/types/dashboard"

function FreightComparison({ freights }: { freights: FreightRecord[] }) {
  const sample = freights.slice(0, 10)
  const categories = sample.map((item) => item.sku)

  const options: ApexOptions = {
    chart: { toolbar: { show: false } },
    plotOptions: {
      bar: { horizontal: false, columnWidth: "60%" },
    },
    xaxis: {
      categories,
      labels: {
        rotate: -45,
      },
    },
    yaxis: {
      title: { text: "Valor (R$)" },
    },
    legend: { position: "top" },
  }

  return (
    <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
      <CardHeader>
        <CardTitle>
          Controle de Fretes: Tarifa Envio x Frete CTE
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Chart
          type="bar"
          height={320}
          options={options}
          series={[
            {
              name: "Tarifa Envio",
              data: sample.map((item) => item.tarifaEnvio),
            },
            {
              name: "Frete CTE",
              data: sample.map((item) => item.freteCte),
            },
          ]}
        />
      </CardContent>
    </Card>
  )
}

export { FreightComparison }
