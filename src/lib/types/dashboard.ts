export type OrderStatus = "paid" | "processing" | "invoiced" | "shipped"
export type ConsolidationStatus = "consolidado" | "pendente" | "parcial"
export type SalesChannel = "MLB" | "ANUNCIO"
export type ProductOrigin = "Nacional" | "Importado"

export interface OrderRecord {
  id: string
  orderDate: string
  statusPedido: OrderStatus
  classificacao: "A" | "B" | "C"
  ufDestino: string
  sku: string
  canal: SalesChannel
  statusConsolidacao: ConsolidationStatus
  nrNF: string
  nrCTE: string
  chaveNF: string
  valorPedido: number
}

export interface SKURecord {
  sku: string
  descricao: string
  origem: ProductOrigin | null
  custoUnitario: number | null
  aliquotaIcmsEntrada: number | null
  margemPercentual: number
}

export interface FreightRecord {
  sku: string
  tarifaEnvio: number
  freteCte: number
}

export interface PendingSkuRecord {
  sku: string
  missingFields: Array<"origem" | "custoUnitario">
}

export interface DashboardFilters {
  ufDestino: string
  sku: string
  canal: SalesChannel | ""
  statusConsolidacao: ConsolidationStatus | ""
}

export interface DashboardPayload {
  orders: OrderRecord[]
  skus: SKURecord[]
  freights: FreightRecord[]
  pendingSkus: PendingSkuRecord[]
}
