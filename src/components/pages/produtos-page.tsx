import { ProdutosSection } from "@/components/organisms/produtos-section"
import type { SKURecord } from "@/lib/types/dashboard"

interface ProdutosPageProps {
  skus: SKURecord[]
}

function ProdutosPage({ skus }: ProdutosPageProps) {
  return <ProdutosSection skus={skus} />
}

export { ProdutosPage }
