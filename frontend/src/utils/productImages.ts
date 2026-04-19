import type { Product } from "../types";

export function getProductImages(product: Product) {
  const images = product.images?.filter(Boolean) ?? [];
  return images.length > 0 ? images : [product.image].filter(Boolean);
}

export function getPrimaryProductImage(product: Product) {
  return getProductImages(product)[0] ?? product.image;
}
