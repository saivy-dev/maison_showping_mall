"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { useCallback } from "react"
import { newArrivals } from "@/lib/products"

function WishlistButton() {
  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  return (
    <button
      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      onClick={handleClick}
      aria-label="Add to wishlist"
    >
      <Heart className="w-4 h-4" />
    </button>
  )
}

function AddToCartButton() {
  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
      <button
        className="w-full bg-primary text-primary-foreground py-3 text-xs tracking-wider hover:bg-primary/90 transition-colors"
        onClick={handleClick}
      >
        ADD TO CART
      </button>
    </div>
  )
}

export function ProductGrid() {
  const featuredProducts = newArrivals.slice(0, 4)

  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
              FEATURED
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/new"
            className="mt-4 md:mt-0 text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
          >
            VIEW ALL
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              className="group"
            >
              <div className="relative aspect-[3/4] bg-muted mb-4 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] tracking-wider px-2 py-1">
                  NEW
                </span>
                <WishlistButton />
                <AddToCartButton />
              </div>

              <div>
                <h3 className="text-sm mb-2 group-hover:text-accent transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">
                    ₩{product.price.toLocaleString()}
                  </span>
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
      </div>
    </section>
  )
}
