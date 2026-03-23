import { ProductListPage } from "@/components/product-list-page"
import { accessoriesProducts } from "@/lib/products"

export default function AccessoriesPage() {
  return (
    <ProductListPage
      eyebrow="ACCESSORIES"
      title="액세서리"
      description="작은 디테일이 스타일을 완성합니다. 가방, 주얼리, 스카프 등 액세서리를 둘러보세요."
      badgeLabel="ACCESSORIES"
      products={accessoriesProducts}
    />
  )
}
