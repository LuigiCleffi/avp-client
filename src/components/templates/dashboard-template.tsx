import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import { DashboardSidebar } from "@/components/organisms/dashboard-sidebar"
import { Outlet, useLocation } from "react-router-dom"

interface DashboardTemplateProps {
  metrics: {
    totalPedidos: number
    pedidosPaid: number
    pendencias: number
    margemMedia: number
  }
}

function DashboardTemplate({
  metrics,
}: DashboardTemplateProps) {
  const { pathname } = useLocation()

  const pageTitle =
    pathname === "/operacoes"
      ? "Dashboard de Operacoes"
      : pathname === "/produtos"
        ? "Modulo de Produtos"
        : pathname === "/logistica"
          ? "Gestao de Logistica"
          : "Visao Geral"

  return (
    <main className="dashboard-shell">
      <div className="dashboard-layout">
        <DashboardSidebar metrics={metrics} />

        <div className="dashboard-main">
          <header className="dashboard-hero">
            <p className="dashboard-tag">OPERACOES + PRODUTOS + LOGISTICA</p>
            <h1>AVP Painel Operacional</h1>
            <p>
              Uma visao unica para pedidos, cadastro tecnico de SKUs e performance de
              frete, com dados mockados para validacao de fluxo.
            </p>
          </header>

          <section className="kpi-grid" aria-label="Indicadores principais">
            <Card size="sm" className="kpi-card">
              <CardHeader>
                <CardTitle>Total de Pedidos</CardTitle>
              </CardHeader>
              <CardContent className="kpi-value">{metrics.totalPedidos}</CardContent>
            </Card>
            <Card size="sm" className="kpi-card">
              <CardHeader>
                <CardTitle>Pedidos Paid</CardTitle>
              </CardHeader>
              <CardContent className="kpi-value">{metrics.pedidosPaid}</CardContent>
            </Card>
            <Card size="sm" className="kpi-card">
              <CardHeader>
                <CardTitle>Pendencias Criticas</CardTitle>
              </CardHeader>
              <CardContent className="kpi-value">{metrics.pendencias}</CardContent>
            </Card>
            <Card size="sm" className="kpi-card">
              <CardHeader>
                <CardTitle>Margem Media SKU</CardTitle>
              </CardHeader>
              <CardContent className="kpi-value">{metrics.margemMedia}%</CardContent>
            </Card>
          </section>

          <section className="page-section" aria-label={pageTitle}>
            <p className="page-eyebrow">Pagina atual</p>
            <h2 className="page-title">{pageTitle}</h2>
            <div className="dashboard-page">
              <Outlet />
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export { DashboardTemplate }
