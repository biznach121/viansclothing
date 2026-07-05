export const PRODUCT_IMAGES = [
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/q66wh65hldrshz1uc75x.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/zhja4s7h10usxagixnpl.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780385808/bmvvwmhqsdnrxnw3o2dr.png",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780385811/oekvsycnpyyssjmjbxht.png",
];

export const BEST_SELLER_IMAGES = [
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387656/rv1afwdtjnh5aqjb5b7l.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387657/iqwsm51xnl8mamqxoswk.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387657/f8pmt0wc2hptlrnprczu.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387658/mo8dusxuotdjfctxagje.jpg",
];

export const CATEGORY_PRODUCT_IMAGES = [
  ...PRODUCT_IMAGES,
  ...BEST_SELLER_IMAGES,
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/twkxqadpujec6xs9vkla.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387656/s5bqnu8uzbohxrdevypk.jpg",
  "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/t4ipeoke8moiofy2dcgw.jpg",
];

type ProductImageKey = {
  id?: string | null;
  slug?: string | null;
  name?: string | null;
};

const BRAND_PRODUCT_IMAGES: Record<string, string> = {
  "heavyweight-hoodie-charcoal": PRODUCT_IMAGES[0],
  "heavyweight-hoodie-cream": PRODUCT_IMAGES[1],
  "heavyweight-hoodie-cobalt": PRODUCT_IMAGES[2],
  "studio-tee-black": PRODUCT_IMAGES[3],
  "studio-tee-natural": BEST_SELLER_IMAGES[0],
  "graphic-tee-frx-mark": BEST_SELLER_IMAGES[1],
  "carbon-bomber": BEST_SELLER_IMAGES[2],
  "field-jacket-olive": BEST_SELLER_IMAGES[3],
  "wide-leg-trouser": CATEGORY_PRODUCT_IMAGES[8],
  "track-pant-charcoal": CATEGORY_PRODUCT_IMAGES[9],
  "studio-cap": CATEGORY_PRODUCT_IMAGES[10],
  "tote-natural": PRODUCT_IMAGES[0],
  "knit-beanie": PRODUCT_IMAGES[1],
  "studio-sock-3pack": PRODUCT_IMAGES[2],
};

export function imageForIndex(images: string[], index: number) {
  return images[index % images.length];
}

export function imageForKey(images: string[], key: string) {
  const index = Array.from(key).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );
  return imageForIndex(images, index);
}

export function shouldUseBrandImageOverrides() {
  const explicit = process.env.NEXT_PUBLIC_BRAND_IMAGE_OVERRIDES?.trim().toLowerCase();
  if (explicit === "true" || explicit === "1") return true;
  if (explicit === "false" || explicit === "0") return false;

  // The Vian's demo catalogue and live dashboards both carry correct product
  // imagery — never override them. The override map only remains as an
  // explicit env-flag escape hatch for the legacy preset mock seeds.
  if (process.env.NEXT_PUBLIC_DEMO_MODE?.trim() === "1") return false;
  const publicKey = process.env.NEXT_PUBLIC_CIMPLIFY_PUBLIC_KEY?.trim() ?? "";
  return !publicKey.startsWith("cpk_live_") && !publicKey.startsWith("cpk_test_");
}

export function brandImageForIndex(images: string[], index: number) {
  return shouldUseBrandImageOverrides() ? imageForIndex(images, index) : undefined;
}

export function brandImageForKey(images: string[], key: string) {
  return shouldUseBrandImageOverrides() ? imageForKey(images, key) : undefined;
}

export function brandImageForProduct(product: ProductImageKey, fallbackIndex?: number) {
  if (!shouldUseBrandImageOverrides()) return undefined;

  const keys = [
    product.slug,
    product.id?.replace(/^prod_/, ""),
    product.id,
    product.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  ].filter((key): key is string => Boolean(key));

  for (const key of keys) {
    const image = BRAND_PRODUCT_IMAGES[key];
    if (image) return image;
  }

  if (typeof fallbackIndex === "number") {
    return imageForIndex(CATEGORY_PRODUCT_IMAGES, fallbackIndex);
  }

  return imageForKey(CATEGORY_PRODUCT_IMAGES, keys[0] ?? "");
}
