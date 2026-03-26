import { useEffect, useMemo, useState } from "react"

import { fetchDashboardData } from "@/lib/services/dashboard.service"
import type {
  ConsolidationStatus,
  DashboardFilters,
  DashboardPayload,
  OrderRecord,
  PendingSkuRecord,
  SalesChannel,
  SKURecord,
} from "@/lib/types/dashboard"

const EMPTY_FILTERS: DashboardFilters = {
  ufDestino: "",
  sku: "",
  canal: "",
  statusConsolidacao: "",
}

function includesNormalized(value: string, query: string): boolean {
  return value.toLowerCase().includes(query.trim().toLowerCase())
}

function applyOrderFilters(
  orders: OrderRecord[],
  filters: DashboardFilters
): OrderRecord[] {
  return orders.filter((order) => {
    const matchesUf =
      filters.ufDestino === "" ||
      includesNormalized(order.ufDestino, filters.ufDestino)

    const matchesSku =
      filters.sku === "" ||
      includesNormalized(order.sku, filters.sku)

    const matchesCanal = filters.canal === "" || order.canal === filters.canal

    const matchesConsolidacao =
      filters.statusConsolidacao === "" ||
      order.statusConsolidacao === filters.statusConsolidacao

    return matchesUf && matchesSku && matchesCanal && matchesConsolidacao
  })
}

function buildFilteredSkus(skus: SKURecord[], orders: OrderRecord[]): SKURecord[] {
  const skuSet = new Set(orders.map((order) => order.sku))
  return skus.filter((sku) => skuSet.has(sku.sku))
}

function buildFilteredPending(
  pendingSkus: PendingSkuRecord[],
  skus: SKURecord[]
): PendingSkuRecord[] {
  const skuSet = new Set(skus.map((sku) => sku.sku))
  return pendingSkus.filter((item) => skuSet.has(item.sku))
}

export function useDashboard() {
  const [filters, setFilters] = useState<DashboardFilters>(EMPTY_FILTERS)
  const [payload, setPayload] = useState<DashboardPayload | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    async function load() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchDashboardData()
        if (isMounted) {
          setPayload(data)
        }
      } catch (loadError) {
        if (isMounted) {
          const message =
            loadError instanceof Error
              ? loadError.message
              : "Falha inesperada ao carregar dados."
          setError(message)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [])

  const data = useMemo(() => {
    if (!payload) {
      return {
        orders: [],
        skus: [],
        freights: [],
        pendingSkus: [],
      } as DashboardPayload
    }

    const filteredOrders = applyOrderFilters(payload.orders, filters)
    const filteredSkus = buildFilteredSkus(payload.skus, filteredOrders)
    const skuSet = new Set(filteredSkus.map((item) => item.sku))

    return {
      orders: filteredOrders,
      skus: filteredSkus,
      freights: payload.freights.filter((item) => skuSet.has(item.sku)),
      pendingSkus: buildFilteredPending(payload.pendingSkus, filteredSkus),
    }
  }, [payload, filters])

  const quickFilterOptions = useMemo(() => {
    const source = payload ?? { orders: [] as OrderRecord[] }

    const ufDestino = [...new Set(source.orders.map((item) => item.ufDestino))]
    const sku = [...new Set(source.orders.map((item) => item.sku))]
    const canal = [...new Set(source.orders.map((item) => item.canal))] as SalesChannel[]
    const statusConsolidacao = [
      ...new Set(source.orders.map((item) => item.statusConsolidacao)),
    ] as ConsolidationStatus[]

    return {
      ufDestino,
      sku,
      canal,
      statusConsolidacao,
    }
  }, [payload])

  const metrics = useMemo(() => {
    const totalPedidos = data.orders.length
    const pedidosPaid = data.orders.filter((order) => order.statusPedido === "paid").length
    const pendencias = data.pendingSkus.length
    const margemMedia =
      data.skus.length === 0
        ? 0
        : data.skus.reduce((acc, sku) => acc + sku.margemPercentual, 0) /
          data.skus.length

    return {
      totalPedidos,
      pedidosPaid,
      pendencias,
      margemMedia: Number(margemMedia.toFixed(2)),
    }
  }, [data])

  function updateFilter<K extends keyof DashboardFilters>(
    key: K,
    value: DashboardFilters[K]
  ) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function resetFilters() {
    setFilters(EMPTY_FILTERS)
  }

  return {
    data,
    metrics,
    filters,
    quickFilterOptions,
    isLoading,
    error,
    updateFilter,
    resetFilters,
  }
}
