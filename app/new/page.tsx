import { ProductListPage } from "@/components/product-list-page"
import { newArrivals } from "@/lib/products"

export default function NewArrivalsPage() {
  return (
    <ProductListPage
      eyebrow="NEW ARRIVALS"
      title="신상품"
      description="이번 주 새롭게 입고된 아이템을 한눈에 확인하세요. 시즌 트렌드를 담은 의류와 액세서리를 빠르게 만나볼 수 있습니다."
      badgeLabel="NEW"
      products={newArrivals}
      enablePriceFilter
    />
  )
}
