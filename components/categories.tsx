import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    title: "Clothing",
    subtitle: "의류 컬렉션",
    count: "120+ items",
    href: "/clothing",
  },
  {
    title: "Accessories",
    subtitle: "악세서리",
    count: "85+ items",
    href: "/accessories",
  },
  {
    title: "Lifestyle",
    subtitle: "라이프스타일",
    count: "60+ items",
    href: "/lifestyle",
  },
]

export function Categories() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            CATEGORIES
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium">
            Shop by Category
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="group relative aspect-[3/4] bg-muted overflow-hidden"
            >
              {/* Placeholder for category image */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-foreground/60" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs tracking-widest text-card mb-2">{category.count}</p>
                    <h3 className="font-serif text-2xl lg:text-3xl text-card font-medium mb-1">
                      {category.title}
                    </h3>
                    <p className="text-card/80 text-sm">{category.subtitle}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-card group-hover:text-foreground transition-colors">
                    <ArrowUpRight className="w-5 h-5 text-card group-hover:text-foreground transition-colors" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
