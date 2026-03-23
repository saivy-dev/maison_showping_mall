import { ProductListPage } from "@/components/product-list-page"
import { clothingProducts } from "@/lib/products"

export default function ClothingPage() {
  return (
    <ProductListPage
      eyebrow="CLOTHING"
      title="의류"
      description="데일리 룩부터 포멀 스타일링까지, 시즌에 맞는 의류 컬렉션을 만나보세요."
      badgeLabel="CLOTHING"
      products={clothingProducts}
    />
  )
}
