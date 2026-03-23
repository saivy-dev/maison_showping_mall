import { ProductListPage } from "@/components/product-list-page"
import { bestSellers } from "@/lib/products"

export default function BestPage() {
  return (
    <ProductListPage
      eyebrow="BEST SELLERS"
      title="베스트"
      description="가장 많은 사랑을 받은 베스트 아이템을 모았습니다. 지금 가장 인기 있는 스타일을 확인해보세요."
      badgeLabel="BEST"
      products={bestSellers}
    />
  )
}
