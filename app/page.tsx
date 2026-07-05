import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getServerClient, tags, type Collection, type Product } from "@/lib/server-client";
import { HeroCarousel } from "@/components/hero-carousel";
import { CollectionStrip } from "@/components/collection-strip";
import { BrandMarquee } from "@/components/brand-marquee";
import { Newsletter } from "@/components/newsletter";
import { StoreProductCard } from "@/components/store-product-card";
import { brand } from "@/lib/brand";
import {
  BEST_SELLER_IMAGES,
  PRODUCT_IMAGES,
  brandImageForProduct,
  shouldUseBrandImageOverrides,
} from "@/lib/brand-assets";

export const metadata: Metadata = {
  title: brand.hero.title,
  description: brand.description,
};

export const revalidate = 3600;

const FEATURED_CATEGORIES = [
  {
    title: "Office",
    href: "/categories/office",
    image: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780385787/glazgwiofldbntzvr3j3.png",
  },
  {
    title: "Suits",
    href: "/categories/suits",
    image: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1783251922/icsybjjeigagb3y6muce.jpg",
  },
];

const CATEGORY_TRIO = [
  {
    title: "Sets",
    href: "/categories/sets",
    image: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387656/s5bqnu8uzbohxrdevypk.jpg",
  },
  {
    title: "Tops",
    href: "/categories/tops",
    image: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/t4ipeoke8moiofy2dcgw.jpg",
  },
  {
    title: "Dresses",
    href: "/categories/dresses",
    image: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780387659/twkxqadpujec6xs9vkla.jpg",
  },
];

interface CollectionWithProducts {
  collection: Collection;
  products: Product[];
}

function isDropFourCollection(collection: Collection) {
  const label = `${collection.name} ${collection.slug}`.toLowerCase();
  return label.includes("drop 04") || label.includes("drop-04") || label.includes("latest-drop");
}

function isBestSellersCollection(collection: Collection) {
  const label = `${collection.name} ${collection.slug}`.toLowerCase();
  return label.includes("best seller") || label.includes("best-seller");
}

async function getHomeData() {
  const client = getServerClient();
  const [collectionsRes, productsRes] = await Promise.all([
    client.catalogue.getCollections({
      cacheOptions: { revalidate: 3600, tags: [tags.collections()] },
    }),
    client.catalogue.getProducts(
      { limit: 14 },
      { cacheOptions: { revalidate: 3600, tags: [tags.products()] } },
    ),
  ]);

  const collections = collectionsRes.ok ? collectionsRes.value : [];
  const products = productsRes.ok ? productsRes.value.items : [];
  const homeCollections = collections.filter(
    (collection) => isDropFourCollection(collection) && !isBestSellersCollection(collection),
  );
  const collectionsWithProducts: CollectionWithProducts[] = await Promise.all(
    homeCollections.map(async (collection) => {
      const result = await client.catalogue.getCollectionProducts(collection.id, undefined, {
        cacheOptions: {
          revalidate: 3600,
          tags: [tags.collectionProducts(collection.id)],
        },
      });
      const items = result.ok
        ? ((result.value as { items?: Product[] }).items ?? (result.value as Product[]))
        : [];
      return { collection, products: items };
    }),
  );

  return {
    products,
    collections: collectionsWithProducts.filter((item) => item.products.length > 0),
  };
}

export default async function HomePage() {
  const { products, collections } = await getHomeData();
  const useBrandImages = shouldUseBrandImageOverrides();
  const productRow = products.slice(0, PRODUCT_IMAGES.length);

  return (
    <>
      <HeroCarousel />
      {/* Marks the bottom edge of the hero. The Header watches this with an
          IntersectionObserver to flip from transparent to solid once it scrolls
          above the bar — robust to page height and hydration timing. */}
      <div id="hero-sentinel" aria-hidden className="h-px w-full" />

      <section className="px-4 py-10 sm:px-8 lg:px-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
              New arrivals
            </p>
            <h2 className="font-display text-4xl leading-none sm:text-6xl">
              The Kumasi edit
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden text-[11px] uppercase tracking-[0.22em] underline underline-offset-8 transition-opacity hover:opacity-60 sm:inline"
          >
            View all
          </Link>
        </div>
        <Suspense fallback={<ProductRowSkeleton />}>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
            {productRow.map((product, index) => (
              <StoreProductCard
                key={product.id}
                product={product}
                imageOverride={useBrandImages ? brandImageForProduct(product, index) : undefined}
              />
            ))}
          </div>
        </Suspense>
      </section>

      <section className="grid min-h-[100svh] bg-black md:grid-cols-2">
        {FEATURED_CATEGORIES.map((category) => (
          <CategoryPanel key={category.title} category={category} size="large" />
        ))}
      </section>

      <section className="grid bg-white md:grid-cols-3">
        {CATEGORY_TRIO.map((category) => (
          <ProductCategoryTile key={category.title} category={category} />
        ))}
      </section>

      <section className="grid bg-white lg:grid-cols-[1fr_1.1fr]">
        <div className="flex min-h-[70svh] flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Kumasi, Ghana
          </p>
          <h2 className="max-w-3xl font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.82]">
            Elegance, every day.
          </h2>
          <p className="mt-8 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            {brand.name} designs contemporary everyday and corporate wear for women who move
            between boardrooms, dinners, ceremonies, and everyday ease. Simple, elegant, confident.
          </p>
        </div>
        <div className="grid min-h-[70svh] place-items-center overflow-hidden bg-black p-10 sm:p-16">
          <img
            src="/vians-clothing-logo-large.png"
            alt="Vian’s Clothing gold wordmark"
            className="max-h-[52svh] w-auto max-w-full object-contain"
            loading="lazy"
          />
        </div>
      </section>

      <BrandMarquee />

      {collections.map(({ collection, products: collectionProducts }) => (
        <Suspense key={collection.id} fallback={<StripSkeleton title="Best Sellers" />}>
          <CollectionStrip
            collection={collection}
            products={collectionProducts}
            collectionHref={`/collections/${collection.slug}`}
            imageOverrides={useBrandImages ? BEST_SELLER_IMAGES : undefined}
            titleOverride="Best Sellers"
          />
        </Suspense>
      ))}

      <KumasiSinceSection />

      <Newsletter />
    </>
  );
}

function KumasiSinceSection() {
  return (
    <section className="grid min-h-[72svh] items-center bg-white px-5 py-16 sm:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:py-20">
      <div className="max-w-xl">
        <p className="mb-5 text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
          Kumasi, Ghana
        </p>
        <h2 className="font-display text-[clamp(3rem,6vw,6.5rem)] leading-[0.88]">
          Visit us in Kumasi
        </h2>
        <p className="mt-8 max-w-lg text-base leading-8 text-foreground/82 sm:text-lg">
          {brand.name} welcomes women into an intimate Kumasi wardrobe room for
          everyday and corporate pieces, occasion styling, and everyday polish.
          Discover the edit in person and explore the fit firsthand.
        </p>
        <Link
          href="/contact"
          className="mt-10 inline-flex text-[13px] font-semibold uppercase tracking-[0.18em] underline underline-offset-8 transition-opacity hover:opacity-60"
        >
          Discover our boutique
        </Link>
      </div>
      <div className="mt-12 lg:mt-0">
        <img
          src="/kumasi-boutique.png"
          alt="Vian’s Clothing Kumasi boutique illustration"
          className="h-auto w-full object-contain"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function CategoryPanel({
  category,
}: {
  category: { title: string; href: string; image: string };
  size: "large";
}) {
  return (
    <Link
      href={category.href}
      className="group relative block min-h-[82svh] overflow-hidden text-white md:min-h-[100svh]"
    >
      <img
        src={category.image}
        alt={`${category.title} collection`}
        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.12),rgba(0,0,0,.62))]" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-10">
        <h2 className="font-display text-[clamp(3.8rem,9vw,9rem)] leading-[0.8]">
          {category.title}
        </h2>
        <span className="mb-2 text-[11px] uppercase tracking-[0.26em] underline underline-offset-8">
          Explore
        </span>
      </div>
    </Link>
  );
}

function ProductCategoryTile({
  category,
}: {
  category: { title: string; href: string; image: string };
}) {
  return (
    <Link
      href={category.href}
      className="group relative grid min-h-[78svh] overflow-hidden bg-white text-white"
    >
      <img
        src={category.image}
        alt={`${category.title} category`}
        className="absolute inset-0 h-full w-full object-contain px-4 py-8 transition duration-700 ease-out group-hover:scale-[1.035] sm:px-8 sm:py-10"
        loading="lazy"
      />
      <div className="relative z-10 grid place-items-center text-center">
        <div className="translate-y-10">
          <h2 className="font-display text-[clamp(3.1rem,5.8vw,5.6rem)] uppercase leading-none text-white drop-shadow-[0_2px_14px_rgba(0,0,0,.32)]">
            {category.title}
          </h2>
          <span className="mt-5 inline-flex flex-col items-center text-[clamp(1.1rem,1.55vw,1.55rem)] font-medium uppercase leading-none text-white drop-shadow-[0_1px_9px_rgba(0,0,0,.35)]">
            Shop
            <span className="mt-2 h-px w-16 bg-white/65 transition-all duration-300 group-hover:w-24" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function ProductRowSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
      {Array.from({ length: PRODUCT_IMAGES.length }).map((_, index) => (
        <div key={index} className="aspect-[3/4] animate-pulse bg-muted" />
      ))}
    </div>
  );
}

function StripSkeleton({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
      <h2 className="m-0 mb-5 font-display text-[34px] leading-none">{title}</h2>
      <div className="grid grid-flow-col auto-cols-[minmax(220px,1fr)] gap-4 overflow-x-auto pb-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="aspect-square animate-pulse bg-muted" />
        ))}
      </div>
    </section>
  );
}
