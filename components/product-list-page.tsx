"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import type { Product } from "@/lib/products"

type ProductListPageProps = {
  eyebrow: string
  title: string
  description: string
  badgeLabel: string
  products: Product[]
  enablePriceFilter?: boolean
}

export function ProductListPage({
  eyebrow,
  title,
  description,
  badgeLabel,
  products,
  enablePriceFilter = false,
}: ProductListPageProps) {
  const minPrice = useMemo(() => Math.min(...products.map((product) => product.price)), [products])
  const maxPrice = useMemo(() => Math.max(...products.map((product) => product.price)), [products])
  const sliderStep = 1000
  const [maxSelectedPrice, setMaxSelectedPrice] = useState(maxPrice)

  const visibleProducts = useMemo(() => {
    if (!enablePriceFilter) {
      return products
    }

    return products.filter((product) => product.price <= maxSelectedPrice)
  }, [enablePriceFilter, maxSelectedPrice, products])

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-14 lg:py-20 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <p className="text-xs tracking-[0.3em] text-muted-foreground mb-4">{eyebrow}</p>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4">{title}</h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl">{description}</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          {enablePriceFilter && (
            <div className="mb-8 border border-border rounded-lg p-4 lg:p-5 bg-card">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
                <p className="text-sm tracking-wider text-foreground">가격대 필터</p>
                <p className="text-sm text-muted-foreground">
                  최대 가격: ₩{maxSelectedPrice.toLocaleString()}
                </p>
              </div>
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                step={sliderStep}
                value={maxSelectedPrice}
                onChange={(event) => setMaxSelectedPrice(Number(event.target.value))}
                className="w-full accent-primary"
                aria-label="최대 가격 필터"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>₩{minPrice.toLocaleString()}</span>
                <span>₩{maxPrice.toLocaleString()}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                현재 {visibleProducts.length}개의 상품이 표시됩니다.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {visibleProducts.map((product) => (
              <Link key={product.id} href={product.href} className="group">
                <div className="relative aspect-[3/4] bg-muted mb-4 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] tracking-wider px-2 py-1">
                    {badgeLabel}
                  </span>
                </div>

                <div>
                  <h2 className="text-sm mb-2 group-hover:text-accent transition-colors">{product.name}</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">₩{product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ₩{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {enablePriceFilter && visibleProducts.length === 0 && (
            <p className="mt-8 text-sm text-muted-foreground text-center">
              선택한 가격대에 맞는 상품이 없습니다. 슬라이더를 오른쪽으로 이동해보세요.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
