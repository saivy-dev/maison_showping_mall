import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-6">
            SPRING / SUMMER 2026
          </p>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight text-balance mb-8">
            Timeless elegance meets modern sophistication
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            당신의 일상에 특별한 순간을 더하는 프리미엄 컬렉션을 만나보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm tracking-wider hover:bg-primary/90 transition-colors"
            >
              SHOP NOW
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-8 py-4 text-sm tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              OUR STORY
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground">
        <span className="text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-muted-foreground/50" />
      </div>
    </section>
  )
}
