"use client";

import { SearchPage } from "@cimplify/sdk/react";
import { StoreProductCard } from "@/components/store-product-card";
import { brandImageForProduct } from "@/lib/brand-assets";

export function SearchClient() {
  return (
    <SearchPage
      renderCard={(product) => (
        <StoreProductCard
          product={product}
          imageOverride={brandImageForProduct(product)}
        />
      )}
    />
  );
}
