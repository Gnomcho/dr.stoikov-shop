import { gql } from "@shopify/hydrogen";
import { PageHeading } from "~/components/layout/page-heading";
import { PRODUCT_CARD_FRAGMENT, ProductCard } from "~/components/product/product-card";
import { pageTitle } from "~/lib/meta";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/collection";

const CATALOG_TITLE = "Продукти";

// "all" is a virtual collection on Shopify storefronts: the Storefront API has no
// collection with that handle, so it needs its own query.
const ALL_PRODUCTS_QUERY = gql(
  `
    query AllProducts($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
      products(first: 48) {
        nodes {
          ...ProductCard
        }
      }
    }
  `,
  [PRODUCT_CARD_FRAGMENT],
);

const COLLECTION_QUERY = gql(
  `
    query CollectionPage($handle: String!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
      collection(handle: $handle) {
        title
        products(first: 48) {
          nodes {
            ...ProductCard
          }
        }
      }
    }
  `,
  [PRODUCT_CARD_FRAGMENT],
);

export async function loader({ context, params }: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontClientContext);

  if (params.handle === "all") {
    const { data, errors } = await storefrontClient.graphql(ALL_PRODUCTS_QUERY);
    if (!data) throw new Error(errors?.map(({ message }) => message).join("\n"));
    return { title: CATALOG_TITLE, products: data.products.nodes };
  }

  const { data } = await storefrontClient.graphql(COLLECTION_QUERY, {
    variables: { handle: params.handle },
  });
  if (!data?.collection) throw new Response("Not Found", { status: 404 });
  return { title: data.collection.title, products: data.collection.products.nodes };
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: pageTitle(data?.title ?? CATALOG_TITLE) }];
}

export default function Collection({ loaderData }: Route.ComponentProps) {
  const { title, products } = loaderData;

  return (
    <div className="px-5 py-15">
      <PageHeading title={title} />
      {products.length > 0 ? (
        <ul className="mx-auto grid max-w-350 gap-10 min-[600px]:grid-cols-2 min-[600px]:gap-7.5 min-[900px]:grid-cols-3 min-[1200px]:grid-cols-4">
          {products.map((product) => (
            <li key={product.handle}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-12 text-center text-muted-foreground">Няма намерени продукти.</p>
      )}
    </div>
  );
}
