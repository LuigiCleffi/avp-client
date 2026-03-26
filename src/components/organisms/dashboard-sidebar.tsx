import { NavLink } from "react-router-dom"

interface DashboardSidebarProps {
  metrics: {
    totalPedidos: number
    pedidosPaid: number
    pendencias: number
    margemMedia: number
  }
}

const NAV_ITEMS = [
  { to: "/visao-geral", label: "Visao Geral", short: "01" },
  { to: "/operacoes", label: "Operacoes", short: "02" },
  { to: "/produtos", label: "Produtos", short: "03" },
  { to: "/logistica", label: "Logistica", short: "04" },
]

function DashboardSidebar({ metrics }: DashboardSidebarProps) {
  return (
    <aside className="dashboard-sidebar" aria-label="Navegacao da pagina">
      <div className="sidebar-brand">
        <p className="sidebar-eyebrow">AVP HUB</p>
      </div>

      <nav className="sidebar-nav" aria-label="Secoes principais">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "sidebar-link sidebar-link-active" : "sidebar-link"
            }
          >
            <span>{item.short}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <dl className="sidebar-metrics" aria-label="Indicadores rapidos">
        <div>
          <dt>Pedidos</dt>
          <dd>{metrics.totalPedidos}</dd>
        </div>
        <div>
          <dt></dt>
          <dd>{metrics.pedidosPaid}</dd>
        </div>
        <div>
          <dt>Pendencias</dt>
          <dd>{metrics.pendencias}</dd>
        </div>
        <div>
          <dt>Margem</dt>
          <dd>{metrics.margemMedia}%</dd>
        </div>
      </dl>
    </aside>
  )
}

export { DashboardSidebar }