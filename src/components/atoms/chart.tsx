import ReactApexChart from "react-apexcharts"
import type {
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
  ApexOptions,
} from "apexcharts"

function Chart({
  type,
  series,
  options,
  height = 320,
}: {
  type: "line" | "area" | "bar" | "pie" | "donut" | "scatter"
  series: ApexAxisChartSeries | ApexNonAxisChartSeries
  options: ApexOptions
  height?: number
}) {
  return (
    <ReactApexChart
      type={type}
      series={series}
      options={options}
      height={height}
    />
  )
}

export { Chart }
