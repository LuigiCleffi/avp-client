import { Button } from "@/components/atoms/button"
import { Card, CardContent } from "@/components/atoms/card"
import type {
  ConsolidationStatus,
  DashboardFilters,
  SalesChannel,
} from "@/lib/types/dashboard"

interface FiltersBarProps {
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

function FiltersBar({ filters, options, onChange, onReset }: FiltersBarProps) {
  return (
    <Card className="border border-slate-900/10 bg-white/96 shadow-md shadow-slate-900/5">
      <CardContent className="grid gap-3 md:grid-cols-5 md:items-end">
        <label className="grid gap-1 text-left text-xs text-muted-foreground">
          UF Destino
          <select
            className="h-10 rounded-md border border-slate-900/15 bg-white px-3 text-sm text-slate-900"
            value={filters.ufDestino}
            onChange={(event) => onChange("ufDestino", event.target.value)}
          >
            <option value="">Todas</option>
            {options.ufDestino.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-left text-xs text-muted-foreground">
          SKU
          <input
            className="h-10 rounded-md border border-slate-900/15 bg-white px-3 text-sm text-slate-900"
            list="sku-options"
            value={filters.sku}
            onChange={(event) => onChange("sku", event.target.value)}
            placeholder="Digite ou selecione"
          />
          <datalist id="sku-options">
            {options.sku.map((sku) => (
              <option key={sku} value={sku} />
            ))}
          </datalist>
        </label>

        <label className="grid gap-1 text-left text-xs text-muted-foreground">
          Canal
          <select
            className="h-10 rounded-md border border-slate-900/15 bg-white px-3 text-sm text-slate-900"
            value={filters.canal}
            onChange={(event) =>
              onChange("canal", event.target.value as SalesChannel | "")
            }
          >
            <option value="">Todos</option>
            {options.canal.map((canal) => (
              <option key={canal} value={canal}>
                {canal}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-left text-xs text-muted-foreground">
          Status Consolidação
          <select
            className="h-10 rounded-md border border-slate-900/15 bg-white px-3 text-sm text-slate-900"
            value={filters.statusConsolidacao}
            onChange={(event) =>
              onChange(
                "statusConsolidacao",
                event.target.value as ConsolidationStatus | ""
              )
            }
          >
            <option value="">Todos</option>
            {options.statusConsolidacao.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <Button
          variant="outline"
          className="h-10 border-slate-900/20 bg-white font-semibold text-slate-900"
          onClick={onReset}
        >
          Limpar filtros
        </Button>
      </CardContent>
    </Card>
  )
}

export { FiltersBar }
