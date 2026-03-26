import { OperacoesSection } from "@/components/organisms/operacoes-section"
import type {
  ConsolidationStatus,
  DashboardFilters,
  OrderRecord,
  SalesChannel,
} from "@/lib/types/dashboard"

interface OperacoesPageProps {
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

function OperacoesPage({
  orders,
  filters,
  options,
  onChange,
  onReset,
}: OperacoesPageProps) {
  return (
    <OperacoesSection
      orders={orders}
      filters={filters}
      options={options}
      onChange={onChange}
      onReset={onReset}
    />
  )
}

export { OperacoesPage }
