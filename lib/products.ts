export type Product = {
  id: number
  name: string
  price: number
  originalPrice?: number
  href: string
  imageUrl: string
}

type ProductSeed = Omit<Product, "imageUrl">

function buildProductImageUrl(product: ProductSeed) {
  const encodedKeyword = encodeURIComponent(`${product.name} fashion product`)
  return `https://source.unsplash.com/600x800/?${encodedKeyword}&sig=${product.id}`
}

function withImages(products: ProductSeed[]): Product[] {
  return products.map((product) => ({
    ...product,
    imageUrl: buildProductImageUrl(product),
  }))
}

export const newArrivals: Product[] = withImages([
  {
    id: 101,
    name: "오버핏 트렌치 코트",
    price: 329000,
    originalPrice: 389000,
    href: "/product/101",
  },
  {
    id: 102,
    name: "울 블렌드 니트 탑",
    price: 139000,
    href: "/product/102",
  },
  {
    id: 103,
    name: "플리츠 미디 스커트",
    price: 169000,
    href: "/product/103",
  },
  {
    id: 104,
    name: "레더 미니 크로스백",
    price: 219000,
    href: "/product/104",
  },
  {
    id: 105,
    name: "실크 블렌드 셔츠",
    price: 159000,
    href: "/product/105",
  },
  {
    id: 106,
    name: "하이웨이스트 슬랙스",
    price: 149000,
    originalPrice: 179000,
    href: "/product/106",
  },
  {
    id: 107,
    name: "캐시미어 머플러",
    price: 89000,
    href: "/product/107",
  },
  {
    id: 108,
    name: "스퀘어 토 앵클 부츠",
    price: 269000,
    href: "/product/108",
  },
])

export const bestSellers: Product[] = withImages([
  {
    id: 201,
    name: "캐시미어 블렌드 니트",
    price: 189000,
    originalPrice: 239000,
    href: "/product/201",
  },
  {
    id: 202,
    name: "클래식 더블 재킷",
    price: 279000,
    href: "/product/202",
  },
  {
    id: 203,
    name: "실루엣 데님 팬츠",
    price: 119000,
    href: "/product/203",
  },
  {
    id: 204,
    name: "미니멀 가죽 토트백",
    price: 249000,
    href: "/product/204",
  },
  {
    id: 205,
    name: "메리노 울 가디건",
    price: 159000,
    href: "/product/205",
  },
  {
    id: 206,
    name: "플랫폼 로퍼",
    price: 199000,
    href: "/product/206",
  },
  {
    id: 207,
    name: "슬림 핏 셔츠 원피스",
    price: 179000,
    href: "/product/207",
  },
  {
    id: 208,
    name: "스테이트먼트 이어링",
    price: 69000,
    href: "/product/208",
  },
])

export const clothingProducts: Product[] = withImages([
  {
    id: 301,
    name: "테일러드 싱글 블레이저",
    price: 259000,
    href: "/product/301",
  },
  {
    id: 302,
    name: "슬리브리스 니트 탑",
    price: 99000,
    href: "/product/302",
  },
  {
    id: 303,
    name: "리넨 스트레이트 팬츠",
    price: 149000,
    href: "/product/303",
  },
  {
    id: 304,
    name: "플레어 미디 드레스",
    price: 219000,
    originalPrice: 259000,
    href: "/product/304",
  },
  {
    id: 305,
    name: "크롭 트위드 재킷",
    price: 239000,
    href: "/product/305",
  },
  {
    id: 306,
    name: "코튼 셔츠 블라우스",
    price: 129000,
    href: "/product/306",
  },
  {
    id: 307,
    name: "하프 플리츠 스커트",
    price: 139000,
    href: "/product/307",
  },
  {
    id: 308,
    name: "와이드 레그 트라우저",
    price: 169000,
    href: "/product/308",
  },
])

export const accessoriesProducts: Product[] = withImages([
  {
    id: 401,
    name: "퀼팅 체인 숄더백",
    price: 239000,
    href: "/product/401",
  },
  {
    id: 402,
    name: "골드 레이어드 네크리스",
    price: 79000,
    href: "/product/402",
  },
  {
    id: 403,
    name: "버클 레더 벨트",
    price: 69000,
    href: "/product/403",
  },
  {
    id: 404,
    name: "미니 카드 월렛",
    price: 59000,
    href: "/product/404",
  },
  {
    id: 405,
    name: "실버 후프 이어링",
    price: 49000,
    href: "/product/405",
  },
  {
    id: 406,
    name: "스퀘어 프레임 선글라스",
    price: 89000,
    href: "/product/406",
  },
  {
    id: 407,
    name: "울 블렌드 비니",
    price: 45000,
    href: "/product/407",
  },
  {
    id: 408,
    name: "로고 실크 스카프",
    price: 99000,
    href: "/product/408",
  },
])

export const lifestyleProducts: Product[] = withImages([
  {
    id: 501,
    name: "아로마 캔들 세트",
    price: 59000,
    href: "/product/501",
  },
  {
    id: 502,
    name: "세라믹 머그 2P",
    price: 39000,
    href: "/product/502",
  },
  {
    id: 503,
    name: "코튼 라운지 로브",
    price: 119000,
    href: "/product/503",
  },
  {
    id: 504,
    name: "린넨 쿠션 커버",
    price: 49000,
    href: "/product/504",
  },
  {
    id: 505,
    name: "룸 스프레이",
    price: 35000,
    href: "/product/505",
  },
  {
    id: 506,
    name: "슬리퍼 샌들",
    price: 79000,
    href: "/product/506",
  },
  {
    id: 507,
    name: "우드 트레이",
    price: 54000,
    href: "/product/507",
  },
  {
    id: 508,
    name: "코튼 토트 에코백",
    price: 42000,
    href: "/product/508",
  },
])
