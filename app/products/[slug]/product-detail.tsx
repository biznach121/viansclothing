"use client";

import { useEffect, useMemo, useState } from "react";
import { Price, RichText, useCart, useCartDrawer } from "@cimplify/sdk/react";
import type { Product, ProductWithDetails, VariantView } from "@cimplify/sdk";
import Link from "next/link";
import { StoreProductCard } from "@/components/store-product-card";
import { brandImageForProduct } from "@/lib/brand-assets";
import { brand } from "@/lib/brand";

/**
 * Custom product detail layout (ejected from the SDK `<ProductPage>`).
 *
 * - Editorial two-column gallery + buy box matched to the storefront skin.
 * - Derives variant axes (e.g. Size, Color) from `display_attributes` and lets
 *   the shopper pick one value per axis; resolves the matching variant.
 * - Swaps the main image to the selected variant's image when it has one, and
 *   exposes every product + variant image as a thumbnail strip.
 * - Square ("straight edge") add-to-cart button; opens the cart drawer on add.
 */

type DetailProduct = ProductWithDetails;

interface Axis {
  name: string;
  values: string[];
}

function activeVariants(product: DetailProduct): VariantView[] {
  // The detail endpoint already returns the selectable variants for the product.
  return product.variants ?? [];
}

function buildAxes(variants: VariantView[]): Axis[] {
  const order: string[] = [];
  const values = new Map<string, Set<string>>();
  for (const variant of variants) {
    for (const attr of variant.display_attributes ?? []) {
      if (!values.has(attr.axis_name)) {
        values.set(attr.axis_name, new Set());
        order.push(attr.axis_name);
      }
      values.get(attr.axis_name)!.add(attr.value_name);
    }
  }
  return order.map((name) => ({ name, values: [...values.get(name)!] }));
}

function variantMatches(variant: VariantView, selected: Record<string, string>) {
  const attrs = variant.display_attributes ?? [];
  return Object.entries(selected).every(([axis, value]) =>
    attrs.some((a) => a.axis_name === axis && a.value_name === value),
  );
}

export function ProductDetail({
  product,
  related,
}: {
  product: DetailProduct;
  related: Product[];
}) {
  const { addItem } = useCart();
  const { open } = useCartDrawer();

  const variants = useMemo(() => activeVariants(product), [product]);
  const axes = useMemo(() => buildAxes(variants), [variants]);
  const defaultVariant = useMemo(
    () => variants.find((v) => v.is_default) ?? variants[0],
    [variants],
  );

  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const attr of defaultVariant?.display_attributes ?? []) {
      init[attr.axis_name] = attr.value_name;
    }
    return init;
  });

  const selectedVariant = useMemo(() => {
    if (axes.length === 0) return defaultVariant;
    return variants.find((v) => variantMatches(v, selected));
  }, [axes, variants, selected, defaultVariant]);

  // Most variants here differ by size + colour, and sizes of the same colour
  // look identical. So we key images by colour (one per colour) rather than
  // showing one image per variant — which made the thumbnail rail too long.
  const colorAxis = useMemo(() => axes.find((a) => /colou?r/i.test(a.name)), [axes]);
  const variantColor = (variant?: VariantView) =>
    colorAxis
      ? variant?.display_attributes?.find((a) => a.axis_name === colorAxis.name)?.value_name
      : undefined;
  const colorImage = useMemo(() => {
    const map = new Map<string, string>();
    if (!colorAxis) return map;
    for (const variant of variants) {
      const color = variantColor(variant);
      const img = variant.images?.[0];
      if (color && img && !map.has(color)) map.set(color, img);
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colorAxis, variants]);

  const imageForVariant = (variant?: VariantView) => {
    const color = variantColor(variant);
    if (color && colorImage.has(color)) return colorImage.get(color);
    return variant?.images?.[0];
  };

  // Stable gallery: product images, then one representative image per colour
  // (or per variant when there is no colour axis). Demo image overrides (off for
  // live keys) take the lead slot when present.
  const imageOverride = brandImageForProduct(product);
  const gallery = useMemo(() => {
    const imgs: string[] = [];
    const push = (url?: string | null) => {
      if (url && !imgs.includes(url)) imgs.push(url);
    };
    push(imageOverride);
    push(product.image_url);
    (product.images ?? []).forEach(push);
    if (colorAxis) {
      for (const img of colorImage.values()) push(img);
    } else {
      for (const variant of variants) (variant.images ?? []).forEach(push);
    }
    return imgs;
  }, [imageOverride, product, variants, colorAxis, colorImage]);

  const [activeIdx, setActiveIdx] = useState(0);

  // When the selected variant maps to a gallery image, jump the main view to it.
  useEffect(() => {
    const variantImg = imageForVariant(selectedVariant);
    if (!variantImg) return;
    const idx = gallery.indexOf(variantImg);
    if (idx >= 0) setActiveIdx(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVariant, gallery]);

  const mainImage = gallery[activeIdx] ?? gallery[0];

  const [qty, setQty] = useState(1);
  const [measurements, setMeasurements] = useState("");
  const [status, setStatus] = useState<"idle" | "adding" | "added">("idle");

  const unavailable = axes.length > 0 && !selectedVariant;
  const priceAmount = (((product.default_price as number) +
    ((selectedVariant?.price_adjustment as number) ?? 0)) as unknown) as typeof product.default_price;

  async function handleAdd() {
    if (unavailable) return;
    setStatus("adding");
    // Pass the full variant selection (not just the id) so the cart line shows
    // the real variant name immediately instead of a "variant" placeholder
    // while it waits for the server sync. Only for variants with real options.
    const variantSelection =
      selectedVariant && axes.length > 0
        ? {
            variantId: selectedVariant.id,
            variant: {
              id: selectedVariant.id,
              name: selectedVariant.name,
              price_adjustment: selectedVariant.price_adjustment,
            },
          }
        : undefined;
    // Custom measurements travel as the cart item's special_instructions —
    // the SDK maps them onto the order line, so they reach the merchant
    // attached to exactly this piece.
    const tailoring = measurements.trim();
    await addItem(product, qty, {
      ...(variantSelection ?? {}),
      ...(tailoring ? { specialInstructions: `Custom measurements: ${tailoring}` } : {}),
    });
    setStatus("added");
    open();
    window.setTimeout(() => setStatus("idle"), 1600);
  }

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary">
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="grid h-full w-full place-items-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Vian’s Clothing
                </span>
              )}
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto lg:w-20 lg:flex-col lg:overflow-visible">
                {gallery.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-secondary lg:w-full transition-opacity ${
                      activeIdx === idx ? "ring-1 ring-black" : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" aria-hidden className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy box */}
          <div className="lg:sticky lg:top-24">
            {product.category?.name && (
              <p className="mb-3 text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
                {product.category.name}
              </p>
            )}
            <h1 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.95] m-0">
              {product.name}
            </h1>
            <p className="mt-5 text-xl tracking-wide">
              <Price amount={priceAmount} />
            </p>

            {product.description && (
              <RichText
                html={product.description}
                className="mt-6 max-w-prose text-sm leading-7 text-muted-foreground [&_p]:m-0 [&_p+p]:mt-3"
              />
            )}

            {/* Variant axes */}
            {axes.map((axis) => (
              <div key={axis.name} className="mt-7">
                <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {axis.name}
                  {selected[axis.name] && (
                    <span className="ml-2 text-foreground">{selected[axis.name]}</span>
                  )}
                </p>
                <div className="flex flex-wrap gap-2">
                  {axis.values.map((value) => {
                    const isSelected = selected[axis.name] === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() =>
                          setSelected((prev) => ({ ...prev, [axis.name]: value }))
                        }
                        className={`min-h-10 min-w-10 px-3 text-[12px] uppercase tracking-[0.12em] transition-colors ${
                          isSelected
                            ? "bg-black text-white"
                            : "bg-transparent text-black ring-1 ring-black/20 hover:ring-black"
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="mt-7">
              <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Quantity
              </p>
              <div className="inline-flex items-center ring-1 ring-black/20">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="min-h-11 w-11 text-lg leading-none hover:bg-black hover:text-white transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="min-w-10 text-center text-sm tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="min-h-11 w-11 text-lg leading-none hover:bg-black hover:text-white transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Custom measurements — attached to the order line via
                special_instructions */}
            <div className="mt-7 border border-black/15 p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <label
                  htmlFor="custom-measurements"
                  className="text-[11px] uppercase tracking-[0.2em] text-foreground"
                >
                  {brand.measurements.label}
                </label>
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {brand.measurements.optionalTag}
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-5 text-muted-foreground">
                {brand.measurements.hint}
              </p>
              <textarea
                id="custom-measurements"
                value={measurements}
                onChange={(e) => setMeasurements(e.target.value)}
                placeholder={brand.measurements.placeholder}
                rows={3}
                maxLength={500}
                className="mt-3 w-full resize-y border-0 bg-secondary p-3 text-sm leading-6 outline-none ring-1 ring-black/15 placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-primary"
              />
              <p className="mt-2 text-[12px] text-muted-foreground">
                {brand.measurements.sizeGuidePrompt}{" "}
                <Link
                  href="/size-guide"
                  className="font-semibold text-primary underline underline-offset-4 hover:opacity-70"
                >
                  {brand.measurements.sizeGuideLabel}
                </Link>
              </p>
            </div>

            {/* Add to cart — straight edges (no rounding) */}
            <button
              type="button"
              onClick={handleAdd}
              disabled={status === "adding" || unavailable}
              className="mt-8 flex min-h-13 w-full items-center justify-center rounded-none bg-black px-6 text-[12px] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {unavailable
                ? "Unavailable"
                : status === "adding"
                  ? "Adding…"
                  : status === "added"
                    ? "Added to cart"
                    : "Add to cart"}
            </button>
            {unavailable && (
              <p className="mt-3 text-[12px] text-muted-foreground">
                This combination is sold out. Try another option.
              </p>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 py-14 sm:py-16 border-t border-border mt-8">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground mb-2">
                You may also like
              </p>
              <h2 className="font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-none m-0">
                More from this category.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {related.map((p, index) => (
              <StoreProductCard
                key={p.id}
                product={p}
                imageOverride={brandImageForProduct(p, index)}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
