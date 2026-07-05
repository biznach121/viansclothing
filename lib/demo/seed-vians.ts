/**
 * Vian's Clothing demo catalogue — seeded into the embedded mock registry.
 *
 * Structure mirrors the SDK's own seed functions (business → categories →
 * products → size axes/variants → collections) so every storefront flow —
 * browsing, filtering, add-to-cart, checkout — behaves exactly like a real
 * catalogue. All imagery is Vian's own Cloudinary assets.
 *
 * Category slugs intentionally match `CATEGORY_SLUG_ALIASES` in
 * app/categories/[slug]/page.tsx (office-wear, suits, sets, tops,
 * full-dresses) so category landing pages filter correctly.
 */

import type { MockRegistry } from "@cimplify/sdk/mock";

const ISO = "2026-07-01T00:00:00.000Z";
const SIZES = ["XS", "S", "M", "L", "XL", "2XL"] as const;

const IMG = (path: string) => `https://res.cloudinary.com/dcc5ggnkc/image/upload/${path}`;

interface DemoProduct {
  slug: string;
  name: string;
  price: string;
  category: string;
  description: string;
  /** Cloudinary path (version/id.ext) — gallery variants are derived from it. */
  image: string;
  tags?: string[];
  isSignature?: boolean;
  isNew?: boolean;
}

/**
 * Multi-image gallery derived from one source photo via Cloudinary
 * transforms: the original, a tight detail crop, and (for signature pieces)
 * a black-and-white editorial shot. Exercises the storefront's hover-swap
 * on cards and the thumbnail gallery on product pages.
 */
function galleryFor(p: DemoProduct): string[] {
  const shots = [IMG(p.image), IMG(`c_fill,ar_3:4,g_auto,w_900/${p.image}`)];
  if (p.isSignature) shots.push(IMG(`e_grayscale/${p.image}`));
  return shots;
}

const CATEGORIES = [
  {
    slug: "office-wear",
    name: "Office",
    description: "Structured pieces for boardrooms, meetings, and polished weekdays.",
  },
  {
    slug: "suits",
    name: "Suits",
    description: "Tailored suits and corporate sets cut for commanding weekdays.",
  },
  {
    slug: "sets",
    name: "Sets",
    description: "Coordinated two-piece looks for instant polish.",
  },
  {
    slug: "tops",
    name: "Tops",
    description: "Blouses, statement tops, and clean layers for everyday dressing.",
  },
  {
    slug: "full-dresses",
    name: "Dresses",
    description: "Refined dresses for dinners, ceremonies, and everything after office hours.",
  },
];

const PRODUCTS: DemoProduct[] = [
  // Office
  {
    slug: "boardroom-blazer-dress",
    name: "The Boardroom Blazer Dress",
    price: "750.00",
    category: "office-wear",
    description:
      "A sharp double-breasted blazer dress that runs a full working day without losing its line. Structured shoulders, nipped waist, knee length.",
    image: "v1780385787/glazgwiofldbntzvr3j3.png",
    tags: ["office", "signature"],
    isSignature: true,
  },
  {
    slug: "corporate-day-dress",
    name: "Corporate Day Dress",
    price: "690.00",
    category: "office-wear",
    description:
      "A clean-lined shift with a tailored collar — polished for presentations, easy enough for the commute.",
    image: "v1780387657/iqwsm51xnl8mamqxoswk.jpg",
    tags: ["office"],
    isNew: true,
  },
  // Suits
  {
    slug: "tailored-suit-ivory",
    name: "Tailored Two-Piece Suit · Ivory",
    price: "950.00",
    category: "suits",
    description:
      "Single-breasted jacket with a softly structured shoulder and a straight-leg trouser. Cut for a confident, feminine line.",
    image: "v1783251748/jvlmx8bbwye1vjkafhes.jpg",
    tags: ["suit", "signature"],
    isSignature: true,
    isNew: true,
  },
  {
    slug: "power-suit-noir",
    name: "Power Suit · Noir",
    price: "980.00",
    category: "suits",
    description:
      "The boardroom classic in deep black — peak lapels, sculpted waist, full-length trouser. Presence without a word.",
    image: "v1783251751/vtpyvlhym7emaymcncdj.jpg",
    tags: ["suit"],
    isNew: true,
  },
  {
    slug: "evening-tailored-jumpsuit",
    name: "Evening Tailored Jumpsuit",
    price: "890.00",
    category: "suits",
    description:
      "One zip and done — a tailored jumpsuit that moves from final meeting to dinner without a change of clothes.",
    image: "v1780387657/f8pmt0wc2hptlrnprczu.jpg",
    tags: ["suit", "occasion"],
  },
  // Sets
  {
    slug: "executive-pencil-set",
    name: "Executive Pencil Skirt Set",
    price: "680.00",
    category: "sets",
    description:
      "Matched jacket and pencil skirt in a smooth stretch weave. One decision, whole outfit.",
    image: "v1780387656/s5bqnu8uzbohxrdevypk.jpg",
    tags: ["set"],
    isSignature: true,
  },
  {
    slug: "weekend-monochrome-set",
    name: "Weekend Monochrome Set",
    price: "620.00",
    category: "sets",
    description:
      "A relaxed co-ord with a polished finish — for the days that are yours, not the calendar's.",
    image: "v1780385785/d70ory47jshfpncwdmqq.png",
    tags: ["set"],
  },
  // Tops
  {
    slug: "silk-touch-blouse-white",
    name: "Silk-Touch Blouse · White",
    price: "320.00",
    category: "tops",
    description:
      "A fluid, silk-touch blouse with a clean collar and covered placket. The quiet anchor of a working wardrobe.",
    image: "v1780387659/t4ipeoke8moiofy2dcgw.jpg",
    tags: ["top"],
    isNew: true,
  },
  {
    slug: "structured-shirt-black",
    name: "Structured Shirt · Black",
    price: "340.00",
    category: "tops",
    description:
      "Crisp poplin with a sharpened collar and a slightly extended cuff. Tucks clean, wears strong.",
    image: "v1780387659/zhja4s7h10usxagixnpl.jpg",
    tags: ["top"],
    isSignature: true,
  },
  {
    slug: "statement-top-ivory",
    name: "Statement Top · Ivory",
    price: "300.00",
    category: "tops",
    description:
      "Sculptural neckline, minimal body — one statement piece that finishes a plain trouser instantly.",
    image: "v1780385808/bmvvwmhqsdnrxnw3o2dr.png",
    tags: ["top", "occasion"],
  },
  {
    slug: "classic-camisole",
    name: "Classic Camisole",
    price: "260.00",
    category: "tops",
    description:
      "The layering essential — smooth satin-touch camisole that sits flat under every jacket.",
    image: "v1780385811/oekvsycnpyyssjmjbxht.png",
    tags: ["top"],
  },
  // Dresses
  {
    slug: "column-dress",
    name: "The Column Dress",
    price: "720.00",
    category: "full-dresses",
    description:
      "A floor-skimming column in a weighty drape. Simple in front, memorable when you leave.",
    image: "v1780387659/twkxqadpujec6xs9vkla.jpg",
    tags: ["dress", "occasion"],
    isSignature: true,
  },
  {
    slug: "occasion-wrap-dress",
    name: "Occasion Wrap Dress",
    price: "760.00",
    category: "full-dresses",
    description:
      "A true wrap with a self-tie waist — flattering on every figure, ceremony-ready in minutes.",
    image: "v1780387659/q66wh65hldrshz1uc75x.jpg",
    tags: ["dress", "occasion"],
    isNew: true,
  },
  {
    slug: "city-shift-dress",
    name: "City Shift Dress",
    price: "650.00",
    category: "full-dresses",
    description:
      "The everyday shift, elevated — clean darts, hidden pockets, a hem that behaves in meetings.",
    image: "v1780387656/rv1afwdtjnh5aqjb5b7l.jpg",
    tags: ["dress"],
  },
  {
    slug: "minimal-a-line-dress",
    name: "Minimal A-Line Dress",
    price: "640.00",
    category: "full-dresses",
    description:
      "An unfussy A-line that moves with you. Dress it up with the gold, or down with flats.",
    image: "v1780387658/mo8dusxuotdjfctxagje.jpg",
    tags: ["dress"],
  },
];

const NEW_EDIT_SLUGS = [
  "tailored-suit-ivory",
  "power-suit-noir",
  "silk-touch-blouse-white",
  "occasion-wrap-dress",
  "corporate-day-dress",
];

const BEST_SELLER_SLUGS = [
  "boardroom-blazer-dress",
  "executive-pencil-set",
  "structured-shirt-black",
  "column-dress",
  "evening-tailored-jumpsuit",
];

/**
 * Seed the registry with Vian's catalogue. Expects a registry seeded with
 * `empty` — we overwrite the placeholder `bus_empty` business in place so the
 * mock's captured `defaultBusinessId` stays consistent everywhere (auth,
 * carts, checkout).
 */
export function seedVians(registry: MockRegistry, businessId: string): void {
  registry.businesses.put(businessId, {
    id: businessId,
    name: "Vian’s Clothing",
    handle: "viansclothing",
    business_type: "retail",
    email: "viviangyangma@gmail.com",
    default_currency: "GHS",
    default_phone: "+233549566442",
    default_address: "Kumasi, Ghana",
    default_offers_table_service: false,
    default_accepts_online_orders: true,
    status: "active",
    created_at: ISO,
    updated_at: ISO,
    created_by: "seed",
    preferences: {
      tagline: "Contemporary Everyday & Corporate Wear for Women",
      description:
        "Simple, elegant, confident — office looks, tailored suits, sets, tops, and dresses from Kumasi, Ghana.",
      theme: "monochrome",
      checkout: { allow_guest: true },
    },
    is_online_only: false,
    enabled_payment_types: ["card", "mobile_money"],
    default_location_settings: {},
    country_code: "GH",
    timezone: "Africa/Accra",
  });

  const catIds = new Map<string, string>();
  for (const c of CATEGORIES) {
    const id = `cat_${c.slug}`;
    catIds.set(c.slug, id);
    registry.categories.put(id, {
      id,
      business_id: businessId,
      name: c.name,
      slug: c.slug,
      description: c.description,
      product_ids: [],
      display_order: 0,
      is_active: true,
      created_at: ISO,
      updated_at: ISO,
    });
  }

  for (const p of PRODUCTS) {
    const id = `prod_${p.slug}`;
    const catId = catIds.get(p.category)!;
    const gallery = galleryFor(p);
    registry.products.put(id, {
      id,
      business_id: businessId,
      name: p.name,
      slug: p.slug,
      description: p.description,
      product_type: "product",
      base_price: p.price,
      currency: "GHS",
      image: gallery[0],
      images: gallery,
      is_available: true,
      category_ids: [catId],
      collection_ids: [],
      add_on_ids: [],
      variant_ids: [],
      tags: p.tags ?? [],
      is_signature: p.isSignature ?? false,
      is_new: p.isNew ?? false,
      render_hint: "physical",
      created_at: ISO,
      updated_at: ISO,
    });
    const cat = registry.categories.get(catId)!;
    (cat.product_ids as string[]).push(id);
    registry.categories.put(catId, cat);
  }

  for (const p of PRODUCTS) {
    const productId = `prod_${p.slug}`;
    const axisId = `axis_${p.slug}_size`;
    const axis = {
      id: axisId,
      business_id: businessId,
      product_id: productId,
      name: "Size",
      display_order: 0,
      affects_recipe: false,
      values: SIZES.map((s, i) => ({
        id: `axv_${p.slug}_size_${s.toLowerCase()}`,
        business_id: businessId,
        axis_id: axisId,
        name: s,
        display_order: i,
        created_at: ISO,
        updated_at: ISO,
      })),
      created_at: ISO,
      updated_at: ISO,
    };
    registry.variantAxes.put(axisId, axis);

    const variantIds: string[] = [];
    let first = true;
    for (const sz of axis.values) {
      const variantId = `var_${p.slug}_size_${sz.name.toLowerCase()}`;
      registry.variants.put(variantId, {
        id: variantId,
        product_id: productId,
        business_id: businessId,
        name: sz.name,
        sku: `${p.slug.toUpperCase()}-${sz.name}`,
        price_adjustment: "0.00",
        component_multiplier: "1.00",
        is_default: first,
        is_active: true,
        axis_value_ids: [sz.id],
        created_at: ISO,
        updated_at: ISO,
      });
      variantIds.push(variantId);
      first = false;
    }
    const product = registry.products.get(productId)!;
    product.variant_ids = variantIds;
    registry.products.put(productId, product);
  }

  // "latest-drop" slug matches the home page's collection matcher.
  const newEdit = {
    id: "col_new_edit",
    business_id: businessId,
    name: "The New Edit",
    slug: "latest-drop",
    description: "Just arrived — the latest from Vian’s.",
    product_ids: NEW_EDIT_SLUGS.map((s) => `prod_${s}`),
    is_active: true,
    created_at: ISO,
    updated_at: ISO,
  };
  const bestSellers = {
    id: "col_best_sellers",
    business_id: businessId,
    name: "Best Sellers",
    slug: "best-sellers",
    description: "The pieces everyone keeps coming back for.",
    product_ids: BEST_SELLER_SLUGS.map((s) => `prod_${s}`),
    is_active: true,
    created_at: ISO,
    updated_at: ISO,
  };
  registry.collections.put(newEdit.id, newEdit);
  registry.collections.put(bestSellers.id, bestSellers);
  for (const col of [newEdit, bestSellers]) {
    for (const pid of col.product_ids) {
      const prod = registry.products.get(pid);
      if (prod) {
        (prod.collection_ids as string[]).push(col.id);
        registry.products.put(pid, prod);
      }
    }
  }
}
