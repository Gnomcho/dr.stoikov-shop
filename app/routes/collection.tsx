import { gql } from "@shopify/hydrogen";
import { cn } from "cn";
import { ProtocolGrid, toProtocolCards } from "~/components/home/protocols-section";
import { PRODUCT_CARD_FRAGMENT, ProductCard } from "~/components/product/product-card";
import { CONTAINER } from "~/lib/layout";
import { pageTitle } from "~/lib/meta";
import { protocolByHandle, PROTOCOLS } from "~/lib/protocols";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/collection";

const CATALOG_TITLE = "Продукти";
const CATALOG_DESCRIPTION =
  "BURN, SKIN PROTOCOL и DEFLAMAX — хранителните добавки на д-р Мартин Стойков. Съставът, приемът и цената на всяка на едно място.";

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
        description
        seo {
          description
        }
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
    return { title: CATALOG_TITLE, description: CATALOG_DESCRIPTION, products: data.products.nodes };
  }

  const { data } = await storefrontClient.graphql(COLLECTION_QUERY, {
    variables: { handle: params.handle },
  });
  if (!data?.collection) throw new Response("Not Found", { status: 404 });
  const { title, description, seo, products } = data.collection;
  return { title, description: seo.description || description || CATALOG_DESCRIPTION, products: products.nodes };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: pageTitle(data?.title ?? CATALOG_TITLE) },
    { name: "description", content: data?.description ?? CATALOG_DESCRIPTION },
  ];
}

export default function Collection({ loaderData }: Route.ComponentProps) {
  const { title, products } = loaderData;
  // The protocols get the home page's cards; anything else the store adds keeps the plain product card.
  const byHandle = new Map(products.map((product) => [product.handle, product]));
  const protocolCards = toProtocolCards(
    Object.fromEntries(PROTOCOLS.map(({ key, handle }) => [key, byHandle.get(handle)])),
  );
  const others = products.filter((product) => !protocolByHandle(product.handle));

  return (
    <div className="bg-background text-foreground">
      <div className={cn(CONTAINER, "py-12 min-[900px]:py-16")}>
        <h1 className="mb-10 text-[clamp(38px,5vw,60px)] leading-[1.04] tracking-[-0.01em]">{title}</h1>
        {protocolCards.length > 0 && (
          <>
            {/* Jumps to each pillar's card; /tyalo, /kozha and /dalgoletie land on the same anchors. */}
            <nav aria-label="Тяло, Кожа, Дълголетие" className="-mt-4 mb-10 flex flex-wrap gap-x-8">
              {PROTOCOLS.map(({ anchor, pillar }) => (
                <a
                  key={anchor}
                  href={`#${anchor}`}
                  className="inline-flex min-h-11 items-center text-[17px] font-medium underline-offset-4 hover:underline"
                >
                  {pillar}
                </a>
              ))}
            </nav>
            <ProtocolGrid cards={protocolCards} headingLevel="h2" />
          </>
        )}
        {others.length > 0 && (
          <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((product) => (
              <li key={product.handle}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
        {products.length === 0 && <p className="py-12 text-muted-foreground">Няма намерени продукти.</p>}
        {protocolCards.some((card) => PROTOCOLS.find(({ key }) => key === card.key)?.claim) && (
          <p className="mt-10 max-w-170 text-sm/relaxed text-muted-foreground">
            * Разрешена здравна претенция за посочената съставка. Хранителните добавки не заместват разнообразното и
            балансирано хранене и здравословния начин на живот.
          </p>
        )}
      </div>
    </div>
  );
}
