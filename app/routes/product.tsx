import { AnalyticsEvent, getSelectedProductOptions, gql } from "@shopify/hydrogen";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { ArticleCard } from "~/components/blog/article-card";
import { ProductGallery } from "~/components/product/product-gallery";
import { ProductInfoTabs } from "~/components/product/product-info-tabs";
import { ProductPurchase, variantUrl } from "~/components/product/product-purchase";
import { cardsForProduct } from "~/lib/blog.server";
import { pageTitle } from "~/lib/meta";
import { ProductProvider } from "~/lib/product";
import { protocolByHandle } from "~/lib/protocols";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/product";

const PRODUCT_VARIANT_FRAGMENT = gql(`
  fragment ProductVariantFields on ProductVariant {
    id
    title
    availableForSale
    sku
    selectedOptions {
      name
      value
    }
    price {
      amount
      currencyCode
    }
    compareAtPrice {
      amount
      currencyCode
    }
    image {
      id
      url
      altText
      width
      height
    }
    product {
      title
      handle
    }
  }
`);

const PRODUCT_QUERY = gql(
  `
    query ProductPage(
      $handle: String!
      $selectedOptions: [SelectedOptionInput!]!
      $country: CountryCode
      $language: LanguageCode
    ) @inContext(country: $country, language: $language) {
      product(handle: $handle) {
        id
        handle
        title
        vendor
        description
        descriptionHtml
        requiresSellingPlan
        encodedVariantExistence
        encodedVariantAvailability
        seo {
          title
          description
        }
        featuredImage {
          url
        }
        images(first: 8) {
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
        options {
          name
          optionValues {
            name
            firstSelectableVariant {
              ...ProductVariantFields
            }
          }
        }
        selectedOrFirstAvailableVariant(
          selectedOptions: $selectedOptions
          ignoreUnknownOptions: true
          caseInsensitiveMatch: true
        ) {
          ...ProductVariantFields
        }
        adjacentVariants(
          selectedOptions: $selectedOptions
          ignoreUnknownOptions: true
          caseInsensitiveMatch: true
        ) {
          ...ProductVariantFields
        }
      }
    }
  `,
  [PRODUCT_VARIANT_FRAGMENT],
);

export async function loader({ context, params, request }: Route.LoaderArgs) {
  const { data } = await context.get(storefrontClientContext).graphql(PRODUCT_QUERY, {
    variables: {
      handle: params.handle,
      selectedOptions: getSelectedProductOptions({ searchParams: new URL(request.url).searchParams }),
    },
  });

  if (!data?.product) throw new Response("Not Found", { status: 404 });
  // The protocols' admin descriptions aren't shown (see ProductInfoTabs), so they aren't sent to the browser either.
  const protocol = protocolByHandle(data.product.handle);
  if (protocol) {
    return {
      product: { ...data.product, description: "", descriptionHtml: "" },
      articles: cardsForProduct(protocol.key),
    };
  }
  return { product: data.product, articles: [] };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: pageTitle() }];
  const { product } = data;
  const title = pageTitle(product.seo.title ?? product.title);
  const protocol = protocolByHandle(product.handle);
  // For the protocols, built from the site's facts rather than the merchant's description (see ProductInfoTabs).
  const description = protocol
    ? `${protocol.name} — хранителна добавка. ${protocol.descriptor}. Активни съставки: ${protocol.ingredients}. ${protocol.dose}.`
    : (product.seo.description ?? product.description);
  const image = product.featuredImage?.url;
  const { amount, currencyCode } = product.priceRange.minVariantPrice;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "product" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    ...(image ? [{ property: "og:image", content: image }] : []),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.title,
        description,
        image,
        brand: { "@type": "Brand", name: product.vendor },
        offers: {
          "@type": "Offer",
          price: amount,
          priceCurrency: currencyCode,
          availability: `https://schema.org/${
            product.selectedOrFirstAvailableVariant?.availableForSale ? "InStock" : "OutOfStock"
          }`,
        },
      },
    },
  ];
}

type ProductData = Route.ComponentProps["loaderData"]["product"];

function ProductViewedTracker({ product }: { product: ProductData }) {
  useEffect(() => {
    const variant = product.selectedOrFirstAvailableVariant;
    window.Shopify?.analytics?.publish(AnalyticsEvent.PRODUCT_VIEWED, {
      products: [
        {
          id: product.id,
          title: product.title,
          price: variant?.price ?? product.priceRange.minVariantPrice,
          vendor: product.vendor,
          variantId: variant?.id ?? product.id,
          variantTitle: variant?.title ?? product.title,
          quantity: 1,
          sku: variant?.sku,
        },
      ],
    });
  }, [product]);

  return null;
}

export default function Product({ loaderData }: Route.ComponentProps) {
  const { product } = loaderData;
  const navigate = useNavigate();
  const location = useLocation();

  // Keyed by product: moving between products reuses this route's element, and the
  // selected image and quantity must not carry over.
  return (
    <ProductProvider
      key={product.id}
      product={product}
      onSelect={(result) => {
        const url = variantUrl(
          product,
          result.selectedOptions,
          result.selectedVariant?.product?.handle,
          new URLSearchParams(location.search),
        );
        void navigate(url, {
          replace: true,
          preventScrollReset: true,
          ...(result.status === "resolved" ? { defaultShouldRevalidate: false } : {}),
        });
      }}
    >
      <ProductViewedTracker product={product} />
      <div className="font-sans">
        <div className="mx-auto grid max-w-300 items-start gap-8 px-5 py-15 md:grid-cols-[1.2fr_0.8fr] md:gap-15">
          <ProductGallery images={product.images.nodes} />
          <div className="pt-2.5">
            <h1 className="mb-5 text-[28px] leading-[1.1] font-bold tracking-[1px] uppercase md:text-[40px]">
              {product.title}
            </h1>
            <ProductPurchase product={product} />
          </div>
        </div>
        <ProductInfoTabs descriptionHtml={product.descriptionHtml} protocol={protocolByHandle(product.handle)} />
        {loaderData.articles.length > 0 && (
          <section aria-labelledby="product-articles" className="border-t bg-muted">
            <div className="mx-auto max-w-200 px-5 py-12">
              <h2 id="product-articles" className="mb-6 text-[clamp(26px,3vw,34px)] leading-tight">
                За съставките в блога
              </h2>
              <div className="flex flex-col gap-6">
                {loaderData.articles.map((card) => (
                  <ArticleCard key={card.slug} card={card} layout="row" />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </ProductProvider>
  );
}
