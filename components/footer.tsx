import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

const footerLinks = {
  shop: {
    title: "SHOP",
    links: [
      { href: "/new", label: "New Arrivals" },
      { href: "/best", label: "Best Sellers" },
      { href: "/clothing", label: "Clothing" },
      { href: "/accessories", label: "Accessories" },
      { href: "/sale", label: "Sale" },
    ],
  },
  help: {
    title: "HELP",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/shipping", label: "배송 안내" },
      { href: "/returns", label: "교환 및 반품" },
      { href: "/size-guide", label: "사이즈 가이드" },
      { href: "/contact", label: "고객센터" },
    ],
  },
  about: {
    title: "ABOUT",
    links: [
      { href: "/about", label: "브랜드 소개" },
      { href: "/stores", label: "매장 안내" },
      { href: "/careers", label: "채용" },
      { href: "/sustainability", label: "지속 가능성" },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <h2 className="font-serif text-2xl font-semibold tracking-wider mb-4">
                MAISON
              </h2>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-6">
              세련된 여성을 위한
              <br />
              프리미엄 패션 & 라이프스타일
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary-foreground/70 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-foreground/70 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-foreground/70 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-xs tracking-[0.2em] mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">
            © 2026 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-primary-foreground/50">
            <Link href="/privacy" className="hover:text-primary-foreground transition-colors">
              개인정보처리방침
            </Link>
            <Link href="/terms" className="hover:text-primary-foreground transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
