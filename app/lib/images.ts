const STORE_FILES = "https://cdn.shopify.com/s/files/1/0976/4972/1675/files";

/** An image uploaded to the store's Content > Files, resized by Shopify's CDN. */
export const storeFile = (name: string, width: number) => `${STORE_FILES}/${name}?width=${width}`;

/** Asks Shopify's CDN for a resized copy of a product image. */
export function resizedImage(src: string, width: number) {
  const url = new URL(src);
  url.searchParams.set("width", String(width));
  return url.href;
}
