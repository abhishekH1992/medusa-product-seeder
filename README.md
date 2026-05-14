# medusa-fashion-product-seeder

A reusable Medusa catalog seeder focused on fashion demo stores.

It generates a deterministic catalog of fashion products with:

- 100 products by default
- 1-4 variants per product
- multiple images per product
- reusable fashion category definitions
- configurable image builder, brand name, count, and pricing

## Install

```bash
pnpm add medusa-fashion-product-seeder
```

## Example

```ts
import {
  DEFAULT_FASHION_CATEGORIES,
  buildFashionCatalogProducts,
  mapFashionCategoryIdsByName,
} from "medusa-fashion-product-seeder"

const { result: categories } = await createProductCategoriesWorkflow(container).run({
  input: {
    product_categories: DEFAULT_FASHION_CATEGORIES,
  },
})

const categoryIdByName = mapFashionCategoryIdsByName(categories)

const products = buildFashionCatalogProducts({
  count: 100,
  brand: "North Studio",
  shippingProfileId: shippingProfile.id,
  salesChannelId: defaultSalesChannel.id,
  categoryIdByName,
})

await createProductsWorkflow(container).run({
  input: { products },
})
```

## Custom images

By default, the package uses `placehold.co` image URLs so the catalog works out of the box.

You can swap in your own CDN, Cloudinary, S3, or static asset pipeline:

```ts
const products = buildFashionCatalogProducts({
  shippingProfileId,
  salesChannelId,
  categoryIdByName,
  imageBuilder: ({ handle, shot }) => [
    `https://cdn.example.com/products/${handle}/${shot}-1.jpg`,
    `https://cdn.example.com/products/${handle}/${shot}-2.jpg`,
  ],
})
```

## Publishing

Before publishing publicly, make sure the package name is available on npm:

```bash
pnpm build
npm publish --access public
```

If `medusa-fashion-product-seeder` is already taken, change the `name` field in `package.json` to your own npm scope or package name.
