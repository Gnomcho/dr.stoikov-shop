import { gql } from "@shopify/hydrogen";
import cormorantItalicHref from "~/assets/fonts/cormorant-garamond-italic.woff2?url";
import { FaqSection } from "~/components/home/faq-section";
import { FormulaSection } from "~/components/home/formula-section";
import { FounderSection } from "~/components/home/founder-section";
import { HeroSection } from "~/components/home/hero-section";
import { ProtocolsSection, toProtocolCards } from "~/components/home/protocols-section";
import { RoutineSection } from "~/components/home/routine-section";
import { storeFile } from "~/lib/images";
import { contact } from "~/lib/paths";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/home";

const PROTOCOL_PRODUCT_FRAGMENT = gql(`
  fragment ProtocolProduct on Product {
    handle
    availableForSale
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

export async function loader({ context, request }: Route.LoaderArgs) {
  const { data, errors } = await context.get(storefrontClientContext).graphql(HOME_QUERY);
  if (!data) throw new Error(errors?.map(({ message }) => message).join("\n"));
  return { protocols: toProtocolCards(data), origin: new URL(request.url).origin };
}

export const links: Route.LinksFunction = () => [
  { rel: "preload", href: cormorantItalicHref, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

const TITLE = "STOYKOVMED · Хранителни добавки, формулирани от д-р Мартин Стойков";
const DESCRIPTION =
  "Прецизност отвътре. DEFLAMAX, SKIN PROTOCOL и BURN — хранителни добавки с ясна цел, подбрани съставки и нищо излишно, създадени от пластичния хирург д-р Мартин Стойков.";

export function meta({ data }: Route.MetaArgs) {
  const origin = data?.origin ?? "";
  const image = `${storeFile("product-hero.png", 1200)}&height=630&crop=center`;
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: `${origin}/` },
    { property: "og:type", content: "website" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:image", content: image },
    { property: "og:locale", content: "bg_BG" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${origin}/#organization`,
            name: "STOYKOVMED",
            legalName: "Стойковмед ЕООД",
            url: `${origin}/`,
            email: contact.email,
            telephone: contact.phone.label,
            vatID: "BG208615035",
            address: {
              "@type": "PostalAddress",
              streetAddress: "ул. „Хан Крум“ 13, ет. 3, ап. 9",
              postalCode: "5800",
              addressLocality: "Плевен",
              addressCountry: "BG",
            },
            founder: { "@type": "Person", name: "д-р Мартин Стойков", jobTitle: "Пластичен хирург" },
          },
          {
            "@type": "WebSite",
            "@id": `${origin}/#website`,
            name: "STOYKOVMED",
            url: `${origin}/`,
            inLanguage: "bg",
            publisher: { "@id": `${origin}/#organization` },
          },
        ],
      },
    },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <HeroSection />
      <ProtocolsSection protocols={loaderData.protocols} />
      <FounderSection />
      <FormulaSection />
      <RoutineSection />
      <FaqSection />
    </>
  );
}
