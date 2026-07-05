"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Price, useCart, useCartDrawer } from "@cimplify/sdk/react";
import type { Product, ProductVariant } from "@cimplify/sdk";

const DEFAULT_SIZES = ["XS", "S", "M", "L", "XL"];

type ProductWithVariants = Product & { variants?: ProductVariant[] };

interface Props {
  product: ProductWithVariants;
  imageOverride?: string;
}

function variantLabel(variant: ProductVariant) {
  const size = variant.display_attributes?.find((attr) =>
    attr.axis_name.toLowerCase().includes("size"),
  );
  return size?.value_name ?? variant.name ?? "Size";
}

function productImage(product: ProductWithVariants, imageOverride?: string) {
  return imageOverride ?? product.image_url ?? product.images?.[0] ?? "";
}

export function StoreProductCard({ product, imageOverride }: Props) {
  const href = `/products/${encodeURIComponent(product.slug || product.id)}`;
  const variants = useMemo(
    () => (product.variants ?? []).filter((variant) => variant.is_active !== false),
    [product.variants],
  );
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    variants.find((variant) => variant.is_default)?.id ?? variants[0]?.id,
  );
  const [selectedSize, setSelectedSize] = useState(DEFAULT_SIZES[1]);
  const [status, setStatus] = useState<"idle" | "adding" | "added">("idle");
  // Mobile: the size/add tray stays hidden until the shopper taps the "+"
  // quick-add button. Desktop keeps the hover/focus slide-up behaviour.
  const [quickAdd, setQuickAdd] = useState(false);
  const { addItem } = useCart();
  const { open } = useCartDrawer();
  const image = productImage(product, imageOverride);

  // Only treat variants that expose real options (a Size/Color axis) as selectable.
  // A lone, optionless "Default" variant should never render as a chip — it was
  // the source of the stray "Default" label on the cards.
  const sizeChips = useMemo(() => {
    const seen = new Map<string, string>();
    for (const variant of variants) {
      if (!variant.display_attributes?.length) continue;
      const label = variantLabel(variant);
      if (!seen.has(label)) seen.set(label, variant.id);
    }
    return [...seen].map(([label, id]) => ({ label, id }));
  }, [variants]);

  // Second product image, revealed on hover when the product has more than one.
  const hoverImage = useMemo(() => {
    return (product.images ?? []).find((img) => img && img !== image);
  }, [product.images, image]);

  useEffect(() => {
    setSelectedVariantId(variants.find((variant) => variant.is_default)?.id ?? variants[0]?.id);
  }, [variants]);

  async function handleAdd() {
    setStatus("adding");
    // For real (optioned) variants, pass the full selection so the cart shows
    // the variant name immediately instead of a "variant" placeholder. A lone
    // "Default" variant carries no real options, so we only send its id.
    const selectedVariant = variants.find((v) => v.id === selectedVariantId);
    const variantSelection =
      selectedVariant && selectedVariant.display_attributes?.length
        ? {
            variantId: selectedVariant.id,
            variant: {
              id: selectedVariant.id,
              name: selectedVariant.name ?? variantLabel(selectedVariant),
              price_adjustment: selectedVariant.price_adjustment,
            },
          }
        : selectedVariantId
          ? { variantId: selectedVariantId }
          : undefined;
    await addItem(product, 1, variantSelection);
    setStatus("added");
    setQuickAdd(false);
    open();
    window.setTimeout(() => setStatus("idle"), 1600);
  }

  return (
    <article className="group relative bg-background text-foreground">
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <Link href={href} aria-label={`View ${product.name}`} className="absolute inset-0 z-0">
          {image ? (
            <>
              <img
                src={image}
                alt={product.name}
                className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045] ${
                  hoverImage ? "group-hover:opacity-0" : ""
                }`}
                loading="lazy"
              />
              {hoverImage && (
                <img
                  src={hoverImage}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 ease-out group-hover:scale-[1.045] group-hover:opacity-100"
                  loading="lazy"
                />
              )}
            </>
          ) : (
            <span className="grid h-full w-full place-items-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Vian’s Clothing
            </span>
          )}
        </Link>
        {/* Mobile quick-add trigger — hidden on sm+ where hover reveals the tray */}
        <button
          type="button"
          onClick={() => setQuickAdd(true)}
          aria-label={`Choose size and add ${product.name} to cart`}
          aria-expanded={quickAdd}
          className={`absolute bottom-2 right-2 z-20 grid h-10 w-10 place-items-center bg-white text-xl leading-none text-black shadow-[0_1px_8px_rgba(0,0,0,.18)] transition-opacity sm:hidden ${
            quickAdd ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          +
        </button>
        <div
          className={`absolute inset-x-0 bottom-0 z-10 bg-white/96 p-2 text-black transition-transform duration-300 sm:translate-y-full sm:p-3 sm:group-hover:translate-y-0 sm:group-focus-within:translate-y-0 ${
            quickAdd ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <button
            type="button"
            onClick={() => setQuickAdd(false)}
            aria-label="Close quick add"
            className="absolute right-1 top-1 grid h-8 w-8 place-items-center text-lg leading-none text-black/55 sm:hidden"
          >
            ×
          </button>
          <div className="mb-3 flex flex-wrap gap-1.5 pr-8 sm:pr-0">
            {sizeChips.length > 0
              ? sizeChips.slice(0, 6).map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSelectedVariantId(chip.id)}
                    className={`min-h-8 min-w-8 px-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors sm:min-h-9 sm:min-w-10 sm:px-2 sm:text-[11px] ${
                      selectedVariantId === chip.id
                        ? "bg-black text-white"
                        : "bg-transparent text-black ring-1 ring-black/18 hover:ring-black"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))
              : DEFAULT_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-8 min-w-8 px-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors sm:min-h-9 sm:min-w-10 sm:px-2 sm:text-[11px] ${
                      selectedSize === size
                        ? "bg-black text-white"
                        : "bg-transparent text-black ring-1 ring-black/18 hover:bg-black hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={status === "adding"}
            className="flex min-h-9 w-full items-center justify-center bg-black px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-70 sm:min-h-10 sm:px-4 sm:text-[11px] sm:tracking-[0.2em]"
          >
            {status === "adding" ? "Adding" : status === "added" ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1 pt-3 text-[11px] uppercase tracking-[0.14em] sm:grid-cols-[1fr_auto] sm:gap-3 sm:text-[12px]">
        <Link href={href} className="leading-5 transition-opacity hover:opacity-60">
          {product.name}
        </Link>
        <span className="whitespace-nowrap">
          <Price amount={product.default_price} />
        </span>
      </div>
      <Link
        href={href}
        className="mt-1 inline-flex text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
      >
        View details
      </Link>
    </article>
  );
}
