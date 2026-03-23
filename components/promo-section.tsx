import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function PromoSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Promo Card 1 */}
          <div className="relative aspect-[4/3] bg-secondary flex items-center overflow-hidden group">
            <div className="relative z-10 p-8 lg:p-12">
              <p className="text-xs tracking-[0.3em] text-muted-foreground mb-4">
                SPECIAL OFFER
              </p>
              <h3 className="font-serif text-2xl lg:text-4xl font-medium mb-4 text-balance">
                Spring Collection
                <br />
                Up to 30% Off
              </h3>
              <Link
                href="/sale"
                className="inline-flex items-center gap-2 text-sm tracking-wider hover:gap-3 transition-all"
              >
                SHOP SALE
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Promo Card 2 */}
          <div className="relative aspect-[4/3] bg-primary text-primary-foreground flex items-center overflow-hidden group">
            <div className="relative z-10 p-8 lg:p-12">
              <p className="text-xs tracking-[0.3em] text-primary-foreground/70 mb-4">
                MEMBERS ONLY
              </p>
              <h3 className="font-serif text-2xl lg:text-4xl font-medium mb-4 text-balance">
                Join MAISON Club
                <br />
                Get 15% Off
              </h3>
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 text-sm tracking-wider hover:gap-3 transition-all"
              >
                BECOME A MEMBER
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
