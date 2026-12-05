import { gql } from "@shopify/hydrogen";
import { BlogSection } from "~/components/home/blog-section";
import { BrandStatement } from "~/components/home/brand-statement";
import { CtaBand } from "~/components/home/cta-band";
import { FaqSection } from "~/components/home/faq-section";
import { FormulaSection } from "~/components/home/formula-section";
import { FounderSection } from "~/components/home/founder-section";
import { HeroCarousel } from "~/components/home/hero-carousel";
import { PrinciplesSection } from "~/components/home/principles-section";
import { ProductRows } from "~/components/home/product-rows";
import { ProtocolsSection, toProtocolCards } from "~/components/home/protocols-section";
import { articleBySlug, toCard } from "~/lib/blog.server";
import { storeFile } from "~/lib/images";
import { organizationJsonLd, SHARED_SOCIAL_META } from "~/lib/organization";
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

// Three of DEFLAMAX's ingredients, whose photographs share one dark grade.
const FEATURED_ARTICLES = ["kurkuma-polzi-i-vredi", "bosvelia-polzi-i-protivopokazania", "resveratrol-polzi-i-vredi"];

export async function loader({ context, request }: Route.LoaderArgs) {
  const { data, errors } = await context.get(storefrontClientContext).graphql(HOME_QUERY);
  if (!data) throw new Error(errors?.map(({ message }) => message).join("\n"));
  return {
    protocols: toProtocolCards(data),
    articles: FEATURED_ARTICLES.flatMap((slug) => {
      const article = articleBySlug(slug);
      return article ? [toCard(article)] : [];
    }),
    origin: new URL(request.url).origin,
  };
}

// Facts only: the slogan is a general promise that needs an authorised claim beside it, which a search result can't show.
const TITLE = "STOYKOVMED · Хранителни добавки и преглед при д-р Мартин Стойков";
const DESCRIPTION =
  "Хранителните добавки BURN, SKIN PROTOCOL и DEFLAMAX на д-р Мартин Стойков: публикуван състав, прием и предупреждения. Преглед и онлайн консултация.";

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
    ...SHARED_SOCIAL_META,
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          organizationJsonLd(origin),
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

const lowestPrice = (protocols: { price: { amount: string } }[]) =>
  protocols.map(({ price }) => price).sort((a, b) => Number(a.amount) - Number(b.amount))[0];

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    // The whole page in the dark scope: black ground, gold accents, ivory text.
    <div className="dark bg-black text-foreground">
      <HeroCarousel fromPrice={lowestPrice(loaderData.protocols)} />
      <BrandStatement />
      <ProtocolsSection protocols={loaderData.protocols} />
      <PrinciplesSection />
      <ProductRows />
      <FounderSection />
      <FormulaSection />
      <CtaBand />
      <BlogSection articles={loaderData.articles} />
      <FaqSection />
    </div>
  );
}
