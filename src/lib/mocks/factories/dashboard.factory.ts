import { faker } from "@faker-js/faker"

import type {
  ConsolidationStatus,
  DashboardPayload,
  FreightRecord,
  OrderRecord,
  OrderStatus,
  ProductOrigin,
  SKURecord,
  SalesChannel,
} from "@/lib/types/dashboard"

const UFS = ["SP", "RJ", "MG", "PR", "SC", "RS", "BA", "GO"]
const CHANNELS: SalesChannel[] = ["MLB", "ANUNCIO"]
const ORDER_STATUS: OrderStatus[] = ["paid", "processing", "invoiced", "shipped"]
const CONSOLIDATION_STATUS: ConsolidationStatus[] = ["consolidado", "pendente", "parcial"]

function buildSku(index: number): SKURecord {
  const maybeOrigin: ProductOrigin | null = faker.helpers.arrayElement([
    "Nacional",
    "Importado",
    null,
  ])

  const maybeCost = faker.helpers.arrayElement([
    Number(faker.commerce.price({ min: 20, max: 240 })),
    null,
  ])

  return {
    sku: `SKU-${String(index + 1).padStart(4, "0")}`,
    descricao: `${faker.commerce.productAdjective()} ${faker.commerce.product()}`,
    origem: maybeOrigin,
    custoUnitario: maybeCost,
    aliquotaIcmsEntrada:
      maybeOrigin === null ? null : Number(faker.number.float({ min: 7, max: 18, fractionDigits: 2 })),
    margemPercentual: Number(
      faker.number.float({ min: -8, max: 42, fractionDigits: 2 })
    ),
  }
}

function buildOrder(skus: SKURecord[], index: number): OrderRecord {
  const sku = faker.helpers.arrayElement(skus)
  const orderDate = faker.date.recent({ days: 45 }).toISOString()
  const invoiceBase = faker.number.int({ min: 100000, max: 999999 })

  return {
    id: `PED-${String(index + 1).padStart(5, "0")}`,
    orderDate,
    statusPedido: faker.helpers.arrayElement(ORDER_STATUS),
    classificacao: faker.helpers.arrayElement(["A", "B", "C"]),
    ufDestino: faker.helpers.arrayElement(UFS),
    sku: sku.sku,
    canal: faker.helpers.arrayElement(CHANNELS),
    statusConsolidacao: faker.helpers.arrayElement(CONSOLIDATION_STATUS),
    nrNF: `${invoiceBase}`,
    nrCTE: `${invoiceBase + faker.number.int({ min: 1, max: 200 })}`,
    chaveNF: faker.string.numeric(44),
    valorPedido: Number(faker.commerce.price({ min: 60, max: 1200 })),
  }
}

function buildFreight(sku: SKURecord): FreightRecord {
  const tarifaEnvio = Number(faker.commerce.price({ min: 8, max: 55 }))
  const freteCte = Number(
    (tarifaEnvio + faker.number.float({ min: -10, max: 16, fractionDigits: 2 })).toFixed(2)
  )

  return {
    sku: sku.sku,
    tarifaEnvio,
    freteCte,
  }
}

export function buildDashboardPayload(): DashboardPayload {
  faker.seed(20260326)

  const skus = Array.from({ length: 32 }, (_, index) => buildSku(index))
  const orders = Array.from({ length: 120 }, (_, index) => buildOrder(skus, index))
  const freights = skus.map((sku) => buildFreight(sku))
  const pendingSkus = skus
    .filter((sku) => sku.custoUnitario === null || sku.origem === null)
    .map((sku) => ({
      sku: sku.sku,
      missingFields: [
        ...(sku.origem === null ? (["origem"] as const) : []),
        ...(sku.custoUnitario === null ? (["custoUnitario"] as const) : []),
      ],
    }))

  return {
    orders,
    skus,
    freights,
    pendingSkus,
  }
}
