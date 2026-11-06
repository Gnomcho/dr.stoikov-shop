import { gql } from "@shopify/hydrogen";
import { FaqSection } from "~/components/home/faq-section";
import { FormulaSection } from "~/components/home/formula-section";
import { FounderSection } from "~/components/home/founder-section";
import { HeroSection } from "~/components/home/hero-section";
import { MethodSection } from "~/components/home/method-section";
import { ProtocolsSection, toProtocolCards } from "~/components/home/protocols-section";
import { RoutineSection } from "~/components/home/routine-section";
import { TrustBar } from "~/components/home/trust-bar";
import { storeFile } from "~/lib/images";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/home";

const PROTOCOL_PRODUCT_FRAGMENT = gql(`
  fragment ProtocolProduct on Product {
    handle
    availableForSale
    featuredImage {
      url
      altText
    }
    priceRange {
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

const HOME_QUERY = gql(
  `
    query HomeProtocols($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
      deflamax: product(handle: "deflamax-by-dr-stoykov") {
        ...ProtocolProduct
      }
      skinProtocol: product(handle: "skin-protocol-dr-stoykov") {
        ...ProtocolProduct
      }
      burn: product(handle: "burn-by-dr-stoykov") {
        ...ProtocolProduct
      }
    }
  `,
  [PROTOCOL_PRODUCT_FRAGMENT],
);

export async function loader({ context }: Route.LoaderArgs) {
  const { data, errors } = await context.get(storefrontClientContext).graphql(HOME_QUERY);
  if (!data) throw new Error(errors?.map(({ message }) => message).join("\n"));
  return { protocols: toProtocolCards(data) };
}

const TITLE = "STOYKOVMED · Хранителни добавки, формулирани от д-р Мартин Стойков";
const DESCRIPTION =
  "Прецизност отвътре. DEFLAMAX, SKIN PROTOCOL и BURN — формули с ясна цел, подбрани съставки и нищо излишно, създадени от пластичния хирург д-р Мартин Стойков.";

export function meta() {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:image", content: storeFile("product-hero.png", 1200) },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ProtocolsSection protocols={loaderData.protocols} />
      <FounderSection />
      <MethodSection />
      <FormulaSection />
      <RoutineSection />
      <FaqSection />
    </>
  );
}
