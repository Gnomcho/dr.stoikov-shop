import { gql, type StorefrontApi } from "@shopify/hydrogen";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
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
  }
`);

// Only here to derive the fragment's result type: ResultOf on the fragment itself resolves to `never`.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PRODUCT_CARD_SHAPE_QUERY = gql(`query ProductCardShape { products(first: 1) { nodes { ...ProductCard } } }`, [
  PRODUCT_CARD_FRAGMENT,
]);

export type ProductCardData = StorefrontApi.ResultOf<typeof PRODUCT_CARD_SHAPE_QUERY>["products"]["nodes"][number];

export function ProductCard({ product }: { product: ProductCardData }) {
  const [image, hoverImage] = product.images.nodes;
  const price = product.priceRange.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange.minVariantPrice;

  return (
    <Link
      to={`/products/${product.handle}`}
      className="group flex h-full flex-col rounded-[4px] border border-transparent bg-[#111] p-3.75 text-white transition duration-300 hover:-translate-y-1.25 hover:border-[#333] hover:shadow-[0_10px_30px_rgb(0_0_0/0.05)]"
    >
      <div className="relative mb-5 aspect-5/6 overflow-hidden bg-[#f9f9f9]">
        {image && (
          <img
            src={resizedImage(image.url, 600)}
            alt={image.altText ?? product.title}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        )}
        {hoverImage && (
          <img
            src={resizedImage(hoverImage.url, 600)}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
          />
        )}
        {!product.availableForSale ? (
          <Badge className="absolute top-2.5 left-2.5 bg-[#333] tracking-[1px] text-white uppercase">Изчерпано</Badge>
        ) : (
          isOnSale(price, compareAtPrice) && (
            <Badge className="absolute top-2.5 left-2.5 bg-gold tracking-[1px] text-black uppercase">Разпродажба</Badge>
          )
        )}
      </div>
      <div className="flex flex-1 flex-col text-center">
        <h2 className="mb-2.5 text-sm/snug font-medium tracking-[0.5px] uppercase">{product.title}</h2>
        <Price
          price={price}
          compareAtPrice={compareAtPrice}
          className="mb-4 justify-center font-sans text-sm text-[#ccc]"
        />
        <span className="mt-auto block border border-[#444] px-5 py-2.5 font-sans text-xs tracking-[1px] uppercase transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-black">
          Виж продукта
        </span>
      </div>
    </Link>
  );
}
