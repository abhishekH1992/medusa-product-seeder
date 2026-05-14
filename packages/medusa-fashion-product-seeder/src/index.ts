const FASHION_CATEGORY_NAMES = [
  "Tops",
  "Shirts & Blouses",
  "Knitwear",
  "Hoodies & Sweatshirts",
  "Jackets & Outerwear",
  "Pants & Denim",
  "Dresses & Skirts",
  "Activewear",
  "Footwear",
] as const

export type FashionCategoryName = (typeof FASHION_CATEGORY_NAMES)[number]

export type FashionCategoryInput = {
  name: FashionCategoryName
  is_active: true
}

export type FashionSeedPrice = {
  amount: number
  currency_code: string
}

export type FashionSeedVariant = {
  title: string
  sku: string
  options: Record<string, string>
  prices: FashionSeedPrice[]
}

export type FashionSeedOption = {
  title: string
  values: string[]
}

export type FashionSeedImage = {
  url: string
}

export type FashionSeedProduct = {
  title: string
  category_ids: string[]
  description: string
  handle: string
  weight: number
  status: "published" | "draft"
  shipping_profile_id: string
  images: FashionSeedImage[]
  options: FashionSeedOption[]
  variants: FashionSeedVariant[]
  sales_channels: Array<{ id: string }>
}

export type FashionImageBuilderInput = {
  title: string
  handle: string
  categoryName: FashionCategoryName
  themeLabel: string
  productIndex: number
}

export type FashionPriceBuilderInput = {
  productIndex: number
  title: string
  categoryName: FashionCategoryName
  basePriceEur: number
  basePriceUsd: number
}

export type BuildFashionCatalogOptions = {
  count?: number
  brand?: string
  handlePrefix?: string
  status?: "published" | "draft"
  shippingProfileId: string
  salesChannelId: string
  categoryIdByName: Record<FashionCategoryName, string>
  imageBuilder?: (input: FashionImageBuilderInput) => string[]
  priceBuilder?: (input: FashionPriceBuilderInput) => FashionSeedPrice[]
}

type VariantStrategy =
  | "single"
  | "size2"
  | "size3"
  | "size4"
  | "size2-color2"
  | "shoe4"

type Theme = {
  label: string
  colors: readonly [string, string]
  background: string
  foreground: string
  priceOffset: number
}

type Silhouette = {
  title: string
  handle: string
  category: FashionCategoryName
  variantStrategy: VariantStrategy
  basePriceEur: number
  weight: number
  description: string
}

const THEMES: Theme[] = [
  {
    label: "Studio",
    colors: ["Black", "Ivory"],
    background: "f5f5f4",
    foreground: "111827",
    priceOffset: 0,
  },
  {
    label: "Coastal",
    colors: ["Sand", "Sky"],
    background: "e0f2fe",
    foreground: "0f172a",
    priceOffset: 3,
  },
  {
    label: "Weekend",
    colors: ["Olive", "Stone"],
    background: "ecfccb",
    foreground: "1f2937",
    priceOffset: 2,
  },
  {
    label: "Midnight",
    colors: ["Navy", "Mocha"],
    background: "e9d5ff",
    foreground: "111827",
    priceOffset: 5,
  },
]

const SILHOUETTES: Silhouette[] = [
  {
    title: "Rib Tee",
    handle: "rib-tee",
    category: "Tops",
    variantStrategy: "size2-color2",
    basePriceEur: 32,
    weight: 220,
    description: "A fitted everyday tee built for layering and easy styling.",
  },
  {
    title: "Boxy Tee",
    handle: "boxy-tee",
    category: "Tops",
    variantStrategy: "size2-color2",
    basePriceEur: 34,
    weight: 240,
    description: "A relaxed silhouette with dropped shoulders and soft structure.",
  },
  {
    title: "Long Sleeve Top",
    handle: "long-sleeve-top",
    category: "Tops",
    variantStrategy: "size2-color2",
    basePriceEur: 38,
    weight: 260,
    description: "A slim long-sleeve layer designed for transitional dressing.",
  },
  {
    title: "Tank Top",
    handle: "tank-top",
    category: "Tops",
    variantStrategy: "size2-color2",
    basePriceEur: 28,
    weight: 180,
    description: "A lightweight tank with a clean neckline and soft hand feel.",
  },
  {
    title: "Crop Top",
    handle: "crop-top",
    category: "Tops",
    variantStrategy: "size2-color2",
    basePriceEur: 30,
    weight: 190,
    description: "A cropped essential styled for high-waist pairings.",
  },
  {
    title: "Poplin Shirt",
    handle: "poplin-shirt",
    category: "Shirts & Blouses",
    variantStrategy: "size2",
    basePriceEur: 52,
    weight: 290,
    description: "A crisp shirt with polished tailoring and all-day versatility.",
  },
  {
    title: "Linen Shirt",
    handle: "linen-shirt",
    category: "Shirts & Blouses",
    variantStrategy: "size2",
    basePriceEur: 56,
    weight: 300,
    description: "A breathable shirt with a laid-back drape and textured finish.",
  },
  {
    title: "Satin Blouse",
    handle: "satin-blouse",
    category: "Shirts & Blouses",
    variantStrategy: "size2",
    basePriceEur: 58,
    weight: 230,
    description: "An elevated blouse with subtle sheen for desk-to-dinner styling.",
  },
  {
    title: "Lightweight Knit",
    handle: "lightweight-knit",
    category: "Knitwear",
    variantStrategy: "size3",
    basePriceEur: 62,
    weight: 340,
    description: "A fine-gauge knit made for layering under jackets or over tees.",
  },
  {
    title: "Cable Knit",
    handle: "cable-knit",
    category: "Knitwear",
    variantStrategy: "size3",
    basePriceEur: 68,
    weight: 420,
    description: "A cozy knit with texture, warmth, and a timeless wardrobe feel.",
  },
  {
    title: "Cardigan",
    handle: "cardigan",
    category: "Knitwear",
    variantStrategy: "size2-color2",
    basePriceEur: 64,
    weight: 390,
    description: "A button-front cardigan designed for soft layering and daily wear.",
  },
  {
    title: "Oversized Hoodie",
    handle: "oversized-hoodie",
    category: "Hoodies & Sweatshirts",
    variantStrategy: "size4",
    basePriceEur: 72,
    weight: 520,
    description: "A premium hoodie with volume, comfort, and a street-ready attitude.",
  },
  {
    title: "Quarter Zip",
    handle: "quarter-zip",
    category: "Hoodies & Sweatshirts",
    variantStrategy: "size3",
    basePriceEur: 74,
    weight: 510,
    description: "A sporty zip-neck layer that balances polish with everyday comfort.",
  },
  {
    title: "Relaxed Sweatshirt",
    handle: "relaxed-sweatshirt",
    category: "Hoodies & Sweatshirts",
    variantStrategy: "size4",
    basePriceEur: 68,
    weight: 460,
    description: "A classic sweatshirt shape updated with a softer, roomier fit.",
  },
  {
    title: "Bomber Jacket",
    handle: "bomber-jacket",
    category: "Jackets & Outerwear",
    variantStrategy: "size2",
    basePriceEur: 98,
    weight: 700,
    description: "A modern bomber with easy layering proportions and everyday appeal.",
  },
  {
    title: "Trench Coat",
    handle: "trench-coat",
    category: "Jackets & Outerwear",
    variantStrategy: "single",
    basePriceEur: 130,
    weight: 980,
    description: "A statement outer layer with a clean line and versatile length.",
  },
  {
    title: "Overshirt Jacket",
    handle: "overshirt-jacket",
    category: "Jackets & Outerwear",
    variantStrategy: "size2-color2",
    basePriceEur: 86,
    weight: 640,
    description: "A shirt-jacket hybrid made for layering across changing seasons.",
  },
  {
    title: "Wide Leg Trouser",
    handle: "wide-leg-trouser",
    category: "Pants & Denim",
    variantStrategy: "size4",
    basePriceEur: 64,
    weight: 540,
    description: "A flowing trouser silhouette with movement and refined ease.",
  },
  {
    title: "Tailored Pant",
    handle: "tailored-pant",
    category: "Pants & Denim",
    variantStrategy: "size3",
    basePriceEur: 66,
    weight: 510,
    description: "A clean tailored pant designed for sharper outfit foundations.",
  },
  {
    title: "Cargo Pant",
    handle: "cargo-pant",
    category: "Pants & Denim",
    variantStrategy: "size3",
    basePriceEur: 70,
    weight: 580,
    description: "A utility-inspired pant with modern proportions and function.",
  },
  {
    title: "Denim Jean",
    handle: "denim-jean",
    category: "Pants & Denim",
    variantStrategy: "size4",
    basePriceEur: 72,
    weight: 620,
    description: "A core denim fit built for daily rotation and long-term wear.",
  },
  {
    title: "Slip Dress",
    handle: "slip-dress",
    category: "Dresses & Skirts",
    variantStrategy: "size2",
    basePriceEur: 78,
    weight: 330,
    description: "A fluid dress silhouette that moves seamlessly from day to night.",
  },
  {
    title: "Shirt Dress",
    handle: "shirt-dress",
    category: "Dresses & Skirts",
    variantStrategy: "size2",
    basePriceEur: 82,
    weight: 410,
    description: "A structured shirt dress with clean lines and versatile styling.",
  },
  {
    title: "Pleated Skirt",
    handle: "pleated-skirt",
    category: "Dresses & Skirts",
    variantStrategy: "single",
    basePriceEur: 60,
    weight: 290,
    description: "A polished skirt with movement and an easy midi-ready silhouette.",
  },
  {
    title: "Runner Sneaker",
    handle: "runner-sneaker",
    category: "Footwear",
    variantStrategy: "shoe4",
    basePriceEur: 92,
    weight: 800,
    description: "A lightweight sneaker with a sporty profile and city-ready comfort.",
  },
]

export const DEFAULT_FASHION_CATEGORIES: FashionCategoryInput[] =
  FASHION_CATEGORY_NAMES.map((name) => ({
    name,
    is_active: true as const,
  }))

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function toSkuPart(input: string): string {
  return input
    .toUpperCase()
    .replace(/&/g, "AND")
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function buildDefaultPrices(
  input: FashionPriceBuilderInput
): FashionSeedPrice[] {
  return [
    {
      amount: input.basePriceEur,
      currency_code: "eur",
    },
    {
      amount: input.basePriceUsd,
      currency_code: "usd",
    },
  ]
}

function buildDefaultImages(
  theme: Theme,
  input: FashionImageBuilderInput
): string[] {
  const labels = ["Front", "Back", "Detail"]
  return labels.map((label) => {
    const text = encodeURIComponent(`${input.title} ${label}`)
    return `https://placehold.co/1200x1600/${theme.background}/${theme.foreground}.png?text=${text}`
  })
}

function buildOptions(
  strategy: VariantStrategy,
  theme: Theme
): FashionSeedOption[] {
  switch (strategy) {
    case "single":
      return [{ title: "Size", values: ["OS"] }]
    case "size2":
      return [{ title: "Size", values: ["S", "M"] }]
    case "size3":
      return [{ title: "Size", values: ["S", "M", "L"] }]
    case "size4":
      return [{ title: "Size", values: ["S", "M", "L", "XL"] }]
    case "size2-color2":
      return [
        { title: "Size", values: ["S", "M"] },
        { title: "Color", values: [...theme.colors] },
      ]
    case "shoe4":
      return [{ title: "Size", values: ["37", "38", "39", "40"] }]
  }
}

function buildVariants(
  strategy: VariantStrategy,
  theme: Theme,
  skuBase: string,
  prices: FashionSeedPrice[]
): FashionSeedVariant[] {
  switch (strategy) {
    case "single":
      return [
        {
          title: "OS",
          sku: `${skuBase}-OS`,
          options: { Size: "OS" },
          prices,
        },
      ]
    case "size2":
      return ["S", "M"].map((size) => ({
        title: size,
        sku: `${skuBase}-${size}`,
        options: { Size: size },
        prices,
      }))
    case "size3":
      return ["S", "M", "L"].map((size) => ({
        title: size,
        sku: `${skuBase}-${size}`,
        options: { Size: size },
        prices,
      }))
    case "size4":
      return ["S", "M", "L", "XL"].map((size) => ({
        title: size,
        sku: `${skuBase}-${size}`,
        options: { Size: size },
        prices,
      }))
    case "size2-color2": {
      const sizes = ["S", "M"]
      const colors = [...theme.colors]
      return sizes.flatMap((size) =>
        colors.map((color) => ({
          title: `${size} / ${color}`,
          sku: `${skuBase}-${size}-${toSkuPart(color)}`,
          options: {
            Size: size,
            Color: color,
          },
          prices,
        }))
      )
    }
    case "shoe4":
      return ["37", "38", "39", "40"].map((size) => ({
        title: size,
        sku: `${skuBase}-${size}`,
        options: { Size: size },
        prices,
      }))
  }
}

function buildBasePriceUsd(eurAmount: number): number {
  return Math.round(eurAmount * 1.35)
}

export function mapFashionCategoryIdsByName(
  categories: Array<{ id: string; name: string }>
): Record<FashionCategoryName, string> {
  const map = {} as Record<FashionCategoryName, string>

  for (const categoryName of FASHION_CATEGORY_NAMES) {
    const match = categories.find((category) => category.name === categoryName)
    if (!match) {
      throw new Error(
        `Missing category "${categoryName}". Create all fashion categories before building the catalog.`
      )
    }
    map[categoryName] = match.id
  }

  return map
}

export function buildFashionCatalogProducts(
  options: BuildFashionCatalogOptions
): FashionSeedProduct[] {
  const count = Math.max(1, options.count ?? 100)
  const brand = options.brand ?? "North Studio"
  const handlePrefix = options.handlePrefix
    ? `${slugify(options.handlePrefix)}-`
    : ""
  const status = options.status ?? "published"

  return Array.from({ length: count }, (_, index) => {
    const cycleLength = SILHOUETTES.length * THEMES.length
    const cycleIndex = index % cycleLength
    const edition = Math.floor(index / cycleLength)
    const theme = THEMES[Math.floor(cycleIndex / SILHOUETTES.length)]
    const silhouette = SILHOUETTES[cycleIndex % SILHOUETTES.length]

    const editionSuffix = edition > 0 ? ` Edition ${edition + 1}` : ""
    const title = `${theme.label} ${silhouette.title}${editionSuffix}`
    const handle = `${handlePrefix}${slugify(
      `${theme.label} ${silhouette.handle}${edition > 0 ? ` ${edition + 1}` : ""}`
    )}`
    const skuBase = toSkuPart(handle)
    const basePriceEur = silhouette.basePriceEur + theme.priceOffset + edition * 2
    const prices =
      options.priceBuilder?.({
        productIndex: index,
        title,
        categoryName: silhouette.category,
        basePriceEur,
        basePriceUsd: buildBasePriceUsd(basePriceEur),
      }) ??
      buildDefaultPrices({
        productIndex: index,
        title,
        categoryName: silhouette.category,
        basePriceEur,
        basePriceUsd: buildBasePriceUsd(basePriceEur),
      })

    const images = (
      options.imageBuilder?.({
        title,
        handle,
        categoryName: silhouette.category,
        themeLabel: theme.label,
        productIndex: index,
      }) ??
      buildDefaultImages(theme, {
        title,
        handle,
        categoryName: silhouette.category,
        themeLabel: theme.label,
        productIndex: index,
      })
    ).map((url) => ({ url }))

    const optionsForProduct = buildOptions(silhouette.variantStrategy, theme)

    return {
      title,
      category_ids: [options.categoryIdByName[silhouette.category]],
      description: `${brand} ${silhouette.description} Part of the ${theme.label.toLowerCase()} capsule, it is generated for demo catalogs and client-ready Medusa seeds.`,
      handle,
      weight: silhouette.weight,
      status,
      shipping_profile_id: options.shippingProfileId,
      images,
      options: optionsForProduct,
      variants: buildVariants(
        silhouette.variantStrategy,
        theme,
        skuBase,
        prices
      ),
      sales_channels: [{ id: options.salesChannelId }],
    }
  })
}
