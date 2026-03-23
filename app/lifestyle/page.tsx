import { ProductListPage } from "@/components/product-list-page"
import { lifestyleProducts } from "@/lib/products"

export default function LifestylePage() {
  return (
    <ProductListPage
      eyebrow="LIFESTYLE"
      title="라이프스타일"
      description="일상에 감도를 더해주는 라이프스타일 아이템을 모았습니다. 공간과 취향을 함께 채워보세요."
      badgeLabel="LIFESTYLE"
      products={lifestyleProducts}
    />
  )
}
