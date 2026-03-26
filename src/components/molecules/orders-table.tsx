import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table"
import { useMemo, useState } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import type { OrderRecord } from "@/lib/types/dashboard"

const columnHelper = createColumnHelper<OrderRecord>()

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(value))
}

function OrdersTable({ orders }: { orders: OrderRecord[] }) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns = useMemo(
    () => [
      columnHelper.accessor("statusPedido", {
        header: "Status Pedido",
      }),
      columnHelper.accessor("classificacao", {
        header: "Classificação",
      }),
      columnHelper.accessor("orderDate", {
        header: "Data Pedido",
        cell: (info) => formatDate(info.getValue()),
      }),
      columnHelper.accessor("ufDestino", {
        header: "UF",
      }),
      columnHelper.accessor("sku", {
        header: "SKU",
      }),
      columnHelper.accessor("canal", {
        header: "Canal",
      }),
      columnHelper.accessor("statusConsolidacao", {
        header: "Status Consolidação",
      }),
    ],
    []
  )

  // TanStack Table currently triggers a React Compiler compatibility warning.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: orders,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <Card className="border border-slate-900/10 bg-white/95 shadow-md shadow-slate-900/5">
      <CardHeader>
        <CardTitle>Gestão de Pedidos</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full min-w-[840px] border-collapse text-left text-sm">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-slate-900/15 bg-slate-100/75"
              >
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-3 py-2.5 font-semibold">
                    {header.isPlaceholder ? null : (
                      <button
                        className="inline-flex items-center gap-1 text-slate-900"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </button>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-b/70 border-slate-900/8 odd:bg-white even:bg-slate-50/50 hover:bg-teal-50/50"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3 py-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

export { OrdersTable }
