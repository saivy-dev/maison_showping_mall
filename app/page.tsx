import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { ProductGrid } from "@/components/product-grid"
import { PromoSection } from "@/components/promo-section"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Categories />
      <ProductGrid />
      <PromoSection />
      <Newsletter />
      <Footer />
    </main>
  )
}
