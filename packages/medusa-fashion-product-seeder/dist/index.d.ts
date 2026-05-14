declare const FASHION_CATEGORY_NAMES: readonly ["Tops", "Shirts & Blouses", "Knitwear", "Hoodies & Sweatshirts", "Jackets & Outerwear", "Pants & Denim", "Dresses & Skirts", "Activewear", "Footwear"];
export type FashionCategoryName = (typeof FASHION_CATEGORY_NAMES)[number];
export type FashionCategoryInput = {
    name: FashionCategoryName;
    is_active: true;
};
export type FashionSeedPrice = {
    amount: number;
    currency_code: string;
};
export type FashionSeedVariant = {
    title: string;
    sku: string;
    options: Record<string, string>;
    prices: FashionSeedPrice[];
};
export type FashionSeedOption = {
    title: string;
    values: string[];
};
export type FashionSeedImage = {
    url: string;
};
export type FashionSeedProduct = {
    title: string;
    category_ids: string[];
    description: string;
    handle: string;
    weight: number;
    status: "published" | "draft";
    shipping_profile_id: string;
    images: FashionSeedImage[];
    options: FashionSeedOption[];
    variants: FashionSeedVariant[];
    sales_channels: Array<{
        id: string;
    }>;
};
export type FashionImageBuilderInput = {
    title: string;
    handle: string;
    categoryName: FashionCategoryName;
    themeLabel: string;
    productIndex: number;
};
export type FashionPriceBuilderInput = {
    productIndex: number;
    title: string;
    categoryName: FashionCategoryName;
    basePriceEur: number;
    basePriceUsd: number;
};
export type BuildFashionCatalogOptions = {
    count?: number;
    brand?: string;
    handlePrefix?: string;
    status?: "published" | "draft";
    shippingProfileId: string;
    salesChannelId: string;
    categoryIdByName: Record<FashionCategoryName, string>;
    imageBuilder?: (input: FashionImageBuilderInput) => string[];
    priceBuilder?: (input: FashionPriceBuilderInput) => FashionSeedPrice[];
};
export declare const DEFAULT_FASHION_CATEGORIES: FashionCategoryInput[];
export declare function mapFashionCategoryIdsByName(categories: Array<{
    id: string;
    name: string;
}>): Record<FashionCategoryName, string>;
export declare function buildFashionCatalogProducts(options: BuildFashionCatalogOptions): FashionSeedProduct[];
export {};
//# sourceMappingURL=index.d.ts.map