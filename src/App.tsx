import { Card, CardContent, CardHeader, CardTitle } from '@/components/atoms/card'
import { LogisticaPage } from '@/components/pages/logistica-page'
import { OperacoesPage } from '@/components/pages/operacoes-page'
import { OverviewPage } from '@/components/pages/overview-page'
import { ProdutosPage } from '@/components/pages/produtos-page'
import { DashboardTemplate } from '@/components/templates/dashboard-template'
import { useDashboard } from '@/lib/hooks/use-dashboard'
import { Navigate, Route, Routes, BrowserRouter } from 'react-router-dom'
import './App.css'

function App() {
  const {
    data,
    metrics,
    filters,
    quickFilterOptions,
    isLoading,
    error,
    updateFilter,
    resetFilters,
  } = useDashboard()

  if (isLoading) {
    return (
      <main className="dashboard-shell grid place-items-center p-8">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Carregando dados mockados...</CardTitle>
          </CardHeader>
          <CardContent>
            Aguarde enquanto preparamos os dados de Operações, Produtos e Logística.
          </CardContent>
        </Card>
      </main>
    )
  }

  if (error) {
    return (
      <main className="dashboard-shell grid place-items-center p-8">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Erro ao carregar dashboard</CardTitle>
          </CardHeader>
          <CardContent>{error}</CardContent>
        </Card>
      </main>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardTemplate metrics={metrics} />}>
          <Route index element={<Navigate to="/operacoes" replace />} />
          <Route path="visao-geral" element={<OverviewPage data={data} />} />
          <Route
            path="operacoes"
            element={
              <OperacoesPage
                orders={data.orders}
                filters={filters}
                options={quickFilterOptions}
                onChange={updateFilter}
                onReset={resetFilters}
              />
            }
          />
          <Route path="produtos" element={<ProdutosPage skus={data.skus} />} />
          <Route
            path="logistica"
            element={
              <LogisticaPage
                freights={data.freights}
                pendingSkus={data.pendingSkus}
              />
            }
          />
          <Route path="*" element={<Navigate to="/operacoes" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
