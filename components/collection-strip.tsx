import Link from "next/link";
import type { Collection, Product } from "@cimplify/sdk";
import { StoreProductCard } from "./store-product-card";
import { brandImageForProduct } from "@/lib/brand-assets";

interface CollectionStripProps {
  collection: Collection;
  products: Product[];
  collectionHref?: string;
  imageOverrides?: string[];
  titleOverride?: string;
}

export function CollectionStrip({
  collection,
  products,
  collectionHref,
  imageOverrides,
  titleOverride,
}: CollectionStripProps) {
  if (products.length === 0) return null;
  return (
    <section className="px-4 py-12 sm:px-8 lg:px-10">
      <header className="mb-6 grid grid-cols-[1fr_auto] items-end gap-4">
        <h2 className="m-0 font-display text-4xl leading-none sm:text-6xl">
          {titleOverride ?? collection.name}
        </h2>
        {collectionHref && (
          <Link
            href={collectionHref}
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground underline underline-offset-8 transition-opacity hover:opacity-60"
          >
            See all
          </Link>
        )}
        {collection.description && (
          <p className="col-span-full m-0 mt-1 text-sm text-muted-foreground">
            {collection.description}
          </p>
        )}
      </header>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
        {products.slice(0, 4).map((p, index) => (
          <StoreProductCard
            key={p.id}
            product={p}
            imageOverride={imageOverrides ? brandImageForProduct(p, index) : undefined}
          />
        ))}
      </div>
    </section>
  );
}
