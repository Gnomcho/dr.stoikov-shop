import { gql, type StorefrontApi } from "@shopify/hydrogen";
import { cn } from "cn";
import { Link } from "react-router";
import { isOnSale } from "~/lib/format";
import { resizedImage } from "~/lib/images";
import { Price } from "./price";

export const PRODUCT_CARD_FRAGMENT = gql(`
  fragment ProductCard on Product {
    handle
    title
    availableForSale
    images(first: 2) {
      nodes {
        url
        altText
      }
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 2) {
      nodes {
        id
        availableForSale
      }
    }
  }
`);

// Only here to derive the fragment's result type: ResultOf on the fragment itself resolves to `never`.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PRODUCT_CARD_SHAPE_QUERY = gql(`query ProductCardShape { products(first: 1) { nodes { ...ProductCard } } }`, [
  PRODUCT_CARD_FRAGMENT,
]);

export type ProductCardData = StorefrontApi.ResultOf<typeof PRODUCT_CARD_SHAPE_QUERY>["products"]["nodes"][number];

/**
 * A product other than the three protocols, in the same system as their cards: the image on an ivory tile, its
 * status, the name as the card's one link, and the price.
 */
export function ProductCard({ product }: { product: ProductCardData }) {
  const [image, hoverImage] = product.images.nodes;
  const price = product.priceRange.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange.minVariantPrice;
  const status = !product.availableForSale ? "Изчерпано" : isOnSale(price, compareAtPrice) ? "Разпродажба" : null;
  const zoom =
    "transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.02]";

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-4/5 overflow-hidden bg-ivory-deep">
        {image && (
          <img
            src={resizedImage(image.url, 600)}
            alt=""
            loading="lazy"
            className={cn("absolute inset-0 size-full object-cover", zoom)}
          />
        )}
        {hoverImage && (
          <img
            src={resizedImage(hoverImage.url, 600)}
            alt=""
            loading="lazy"
            className={cn("absolute inset-0 size-full object-cover opacity-0 group-hover:opacity-100", zoom)}
          />
        )}
      </div>
      <div className="pt-5">
        {status && <p className="text-sm text-muted-foreground">{status}</p>}
        <h2 className="mt-1 font-serif text-2xl/tight ">
          {/* The name is the card's one link; it stretches over the whole card. */}
          <Link
            to={`/products/${product.handle}`}
            className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {product.title}
          </Link>
        </h2>
        <Price price={price} compareAtPrice={compareAtPrice} className="mt-2 text-xl font-medium" />
      </div>
    </article>
  );
}
