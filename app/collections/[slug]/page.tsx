import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getServerClient,
  tags,
  type Collection,
  type Product,
} from "@/lib/server-client";
import { ListingClient } from "./listing-client";
import { brand } from "@/lib/brand";
import {
  CATEGORY_PRODUCT_IMAGES,
  shouldUseBrandImageOverrides,
} from "@/lib/brand-assets";

// See app/products/[slug]/page.tsx for the rationale on generateStaticParams.
export async function generateStaticParams() {
  const r = await getServerClient().catalogue.getCollections();
  if (!r.ok || r.value.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return r.value.map((c) => ({ slug: c.slug ?? c.id }));
}

export const revalidate = 3600;

interface CollectionData {
  collection: Collection;
  products: Product[];
}

type CollectionResult =
  | { ok: true; data: CollectionData }
  | { ok: false; code: string };

async function getCollection(slug: string): Promise<CollectionResult> {
  const client = getServerClient();
  const colRes = await client.catalogue.getCollectionBySlug(slug, {
    cacheOptions: { revalidate: 3600, tags: [tags.collections()] },
  });
  if (!colRes.ok) return { ok: false, code: colRes.error.code };

  const r = await client.catalogue.getCollectionProducts(colRes.value.id, undefined, {
    cacheOptions: {
      revalidate: 3600,
      tags: [
        tags.collection(colRes.value.id),
        tags.collectionProducts(colRes.value.id),
      ],
    },
  });
  const products = r.ok
    ? ((r.value as { items?: Product[] }).items ?? (r.value as Product[]))
    : [];
  return { ok: true, data: { collection: colRes.value, products } };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getCollection(slug);
  if (!result.ok) return {};
  const data = result.data;
  return {
    title: `${data.collection.name} — ${brand.name}`,
    description: data.collection.description ?? undefined,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}

async function CollectionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getCollection(slug);
  if (!result.ok) {
    if (result.code === "NOT_FOUND") notFound();
    return <CollectionSkeleton />;
  }
  const { collection, products } = result.data;
  return (
    <>
      <section className="relative overflow-hidden bg-black text-white">
        {collection.image_url && (
          <>
            <img
              src={collection.image_url}
              alt={`${collection.name} collection`}
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-black/45" />
          </>
        )}
        <div className="relative px-5 py-16 sm:px-10 sm:py-20 lg:px-12">
          <nav className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
            <Link href="/" className="hover:text-background transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/85">Collections</span>
            <span>/</span>
            <span className="text-white">{collection.name}</span>
          </nav>
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">
            {brand.name}
          </p>
          <h1 className="m-0 font-display text-[clamp(4rem,9vw,9rem)] leading-[0.82]">
            {collection.name}
          </h1>
          {collection.description && (
            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">
              {collection.description}
            </p>
          )}
          <p className="mt-7 text-[11px] uppercase tracking-[0.18em] text-white/55 tabular-nums">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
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

function CollectionSkeleton() {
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
