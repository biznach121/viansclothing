import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  getServerClient,
  tags,
  type Category,
  type Product,
} from "@/lib/server-client";
import { ListingClient } from "./listing-client";
import { brand } from "@/lib/brand";
import {
  CATEGORY_PRODUCT_IMAGES,
  shouldUseBrandImageOverrides,
} from "@/lib/brand-assets";

const BRAND_CATEGORIES: Record<
  string,
  {
    name: string;
    description: string;
    image: string;
    eyebrow: string;
  }
> = {
  "new-arrivals": {
    name: "New Arrivals",
    eyebrow: "The latest edit",
    description:
      "Fresh pieces selected for the modern Vian’s Clothing wardrobe.",
    image:
      "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/q66wh65hldrshz1uc75x.jpg",
  },
  office: {
    name: "Office",
    eyebrow: "Workwear, sharpened",
    description:
      "Structured pieces for boardrooms, meetings, and polished weekdays in Kumasi and beyond.",
    image:
      "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780385787/glazgwiofldbntzvr3j3.png",
  },
  suits: {
    name: "Suits",
    eyebrow: "Corporate, tailored",
    description:
      "Tailored suits and corporate sets cut for boardrooms, meetings, and commanding weekdays.",
    image:
      "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1783251748/jvlmx8bbwye1vjkafhes.jpg",
  },
  sets: {
    name: "Sets",
    eyebrow: "Matched and finished",
    description:
      "Coordinated two-piece looks for instant polish with minimal styling effort.",
    image:
      "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387656/s5bqnu8uzbohxrdevypk.jpg",
  },
  tops: {
    name: "Tops",
    eyebrow: "The upper line",
    description:
      "Blouses, statement tops, and clean layers designed to anchor everyday dressing.",
    image:
      "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/t4ipeoke8moiofy2dcgw.jpg",
  },
  dresses: {
    name: "Dresses",
    eyebrow: "Occasion-ready",
    description:
      "Refined dresses for dinners, ceremonies, dates, and everything after office hours.",
    image:
      "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/twkxqadpujec6xs9vkla.jpg",
  },
};

// The storefront uses short, friendly category slugs in the nav and on the home
// page; the Cimplify catalogue stores longer slugs. Bridge the two so each page
// resolves to the real backend category (and its correctly-filtered products)
// instead of dropping into the "show every product" fallback. Slugs that already
// match the backend (sets, tops) need no entry. `new-arrivals` has no backend
// category by design — it intentionally falls through to the newest-products view.
const CATEGORY_SLUG_ALIASES: Record<string, string> = {
  office: "office-wear",
  dresses: "full-dresses",
};

// See app/products/[slug]/page.tsx for the rationale on generateStaticParams.
export async function generateStaticParams() {
  const r = await getServerClient().catalogue.getCategories();
  const brandParams = Object.keys(BRAND_CATEGORIES).map((slug) => ({ slug }));
  if (!r.ok || r.value.length === 0) {
    return [{ slug: "__placeholder__" }, ...brandParams];
  }
  return [
    ...r.value.map((c) => ({ slug: c.slug ?? c.id })),
    ...brandParams,
  ];
}

export const revalidate = 3600;

interface CategoryData {
  category: Category;
  products: Product[];
  bannerImage?: string;
  eyebrow?: string;
}

type CategoryResult =
  | { ok: true; data: CategoryData }
  | { ok: false; code: string };

async function getCategory(slug: string): Promise<CategoryResult> {
  const client = getServerClient();
  const fallback = BRAND_CATEGORIES[slug];
  const backendSlug = CATEGORY_SLUG_ALIASES[slug] ?? slug;
  const catRes = await client.catalogue.getCategoryBySlug(backendSlug, {
    cacheOptions: { revalidate: 3600, tags: [tags.categories()] },
  });
  if (!catRes.ok) {
    if (!fallback) return { ok: false, code: catRes.error.code };
    const productsRes = await client.catalogue.getProducts(
      { limit: 24 },
      { cacheOptions: { revalidate: 3600, tags: [tags.products()] } },
    );
    const now = new Date(0).toISOString();
    const category: Category = {
      id: `brand_${slug}`,
      business_id: brand.mock.businessId,
      name: fallback.name,
      slug,
      description: fallback.description,
      created_at: now,
      updated_at: now,
    };
    return {
      ok: true,
      data: {
        category,
        products: productsRes.ok ? productsRes.value.items.slice(0, 12) : [],
        bannerImage: fallback.image,
        eyebrow: fallback.eyebrow,
      },
    };
  }

  const r = await client.catalogue.getCategoryProducts(catRes.value.id, undefined, {
    cacheOptions: {
      revalidate: 3600,
      tags: [
        tags.category(catRes.value.id),
        tags.categoryProducts(catRes.value.id),
      ],
    },
  });
  const products = r.ok
    ? ((r.value as { items?: Product[] }).items ?? (r.value as Product[]))
    : [];
  return {
    ok: true,
    data: {
      // Keep the curated storefront name/description (e.g. "Dresses") over the
      // raw backend label ("Full dresses") when we have a brand entry for this slug.
      category: fallback
        ? { ...catRes.value, name: fallback.name, description: fallback.description }
        : catRes.value,
      products,
      bannerImage: fallback?.image,
      eyebrow: fallback?.eyebrow,
    },
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getCategory(slug);
  if (!result.ok) return {};
  const data = result.data;
  return {
    title: `${data.category.name} — ${brand.name}`,
    description: data.category.description ?? brand.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getCategory(slug);
  if (!result.ok) {
    return <MissingCategory slug={slug} />;
  }
  const { category, products, bannerImage, eyebrow } = result.data;
  return (
    <>
      <section className="relative grid min-h-[62svh] overflow-hidden bg-black text-white lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative z-10 flex flex-col justify-end px-5 py-12 sm:px-10 lg:px-12">
          <nav className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/shop" className="transition-colors hover:text-white">Shop</Link>
            <span>/</span>
            <span className="text-white">{category.name}</span>
          </nav>
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">
            {eyebrow ?? brand.name}
          </p>
          <h1 className="font-display text-[clamp(4rem,9vw,9rem)] leading-[0.82]">
            {category.name}
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-white/78 sm:text-base">
            {category.description ?? brand.description}
          </p>
          <p className="mt-7 text-[11px] uppercase tracking-[0.18em] text-white/55 tabular-nums">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
        {bannerImage && (
          <div className="absolute inset-0 opacity-55 lg:relative lg:opacity-100">
            <img
              src={bannerImage}
              alt={`${category.name} banner`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 lg:bg-black/10" />
          </div>
        )}
      </section>
      <section className="px-4 py-12 sm:px-8 lg:px-10">
        <ListingClient
          products={products}
          imageOverrides={shouldUseBrandImageOverrides() ? CATEGORY_PRODUCT_IMAGES : undefined}
        />
        {products.length === 0 && (
          <p className="text-center mt-8">
            <Link href="/shop" className="font-semibold underline underline-offset-8">
              Browse all products
            </Link>
          </p>
        )}
      </section>
    </>
  );
}

function MissingCategory({ slug }: { slug: string }) {
  return (
    <>
      <section className="bg-black px-5 py-20 text-white sm:px-10">
        <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">
          {brand.name}
        </p>
        <h1 className="font-display text-[clamp(3rem,7vw,7rem)] leading-none">
          {slug.replaceAll("-", " ")}
        </h1>
        <p className="mt-6 max-w-xl text-white/70">
          This edit is being prepared. Browse the full shop while we finish the rack.
        </p>
      </section>
      <section className="px-5 py-12 sm:px-10">
        <Link href="/shop" className="font-semibold underline underline-offset-8">
          Browse all products
        </Link>
      </section>
    </>
  );
}

function CategorySkeleton() {
  return (
    <>
      <section className="bg-foreground py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="h-3 w-32 bg-background/20 rounded mb-3 animate-pulse" />
          <div className="h-12 w-72 bg-background/20 rounded animate-pulse" />
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-muted rounded-2xl animate-pulse" />
          ))}
        </div>
      </section>
    </>
  );
}
