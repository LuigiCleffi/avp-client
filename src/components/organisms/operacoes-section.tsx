import { FiltersBar } from "@/components/molecules/filters-bar"
import { FiscalPanel } from "@/components/molecules/fiscal-panel"
import { OrdersTable } from "@/components/molecules/orders-table"
import type {
  ConsolidationStatus,
  DashboardFilters,
  OrderRecord,
  SalesChannel,
} from "@/lib/types/dashboard"

interface OperacoesSectionProps {
  orders: OrderRecord[]
  filters: DashboardFilters
  options: {
    ufDestino: string[]
    sku: string[]
    canal: SalesChannel[]
    statusConsolidacao: ConsolidationStatus[]
  }
  onChange: <K extends keyof DashboardFilters>(
    key: K,
    value: DashboardFilters[K]
  ) => void
  onReset: () => void
}

function OperacoesSection({
  orders,
  filters,
  options,
  onChange,
  onReset,
}: OperacoesSectionProps) {
  return (
    <section className="grid gap-4" aria-labelledby="operacoes-title">
      <h2
        id="operacoes-title"
        className="text-left text-2xl font-semibold tracking-tight text-slate-900"
      >
        Dashboard de Operações
      </h2>
      <FiltersBar
        filters={filters}
        options={options}
        onChange={onChange}
        onReset={onReset}
      />
      <OrdersTable orders={orders} />
      <FiscalPanel orders={orders} />
    </section>
  )
}

export { OperacoesSection }
