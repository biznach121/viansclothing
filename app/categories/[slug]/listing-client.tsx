import type { Product } from "@cimplify/sdk";
import { StoreProductCard } from "@/components/store-product-card";
import { brandImageForProduct } from "@/lib/brand-assets";

export function ListingClient({
  products,
  imageOverrides,
}: {
  products: Product[];
  imageOverrides?: string[];
}) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
      {products.map((product, index) => (
        <StoreProductCard
          key={product.id}
          product={product}
          imageOverride={imageOverrides ? brandImageForProduct(product, index) : undefined}
        />
      ))}
    </div>
  );
}
