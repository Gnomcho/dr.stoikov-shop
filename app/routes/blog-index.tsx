import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ArticleCard } from "~/components/blog/article-card";
import { ARTICLES, toCard } from "~/lib/blog.server";
import { CONTAINER } from "~/lib/layout";
import { pageTitle } from "~/lib/meta";
import { organizationJsonLd, SHARED_SOCIAL_META } from "~/lib/organization";
import { paths } from "~/lib/paths";
import { latestShopifyArticles, toShopifyCard } from "~/lib/shopify-blog.server";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/blog-index";

const TITLE = "Блог за хранителни добавки и съставки";
const DESCRIPTION =
  "Колаген, куркума, ресвератрол, берберин и още: какво казват изследванията, как се приемат и кой не бива да ги приема. С източници, без преувеличения.";

// The skin articles first, then the ones on single ingredients.
const SHELVES = [
  { products: ["skinProtocol"], title: "Кожа отвътре", intro: "Колаген, хиалуронова киселина и витамините за кожата." },
  {
    products: ["deflamax", "burn"],
    title: "Съставките под лупа",
    intro: "Какво е всяка съставка, какво показват изследванията и как да четете етикета.",
  },
] as const;

export async function loader({ request, context }: Route.LoaderArgs) {
  const cards = ARTICLES.map(toCard);
  // Articles published in the Shopify admin come first, newest first.
  const latest = (await latestShopifyArticles(context.get(storefrontClientContext))).map(toShopifyCard);
  return {
    origin: new URL(request.url).origin,
    shelves: [
      ...(latest.length > 0 ? [{ title: "Най-новото", intro: undefined, cards: latest }] : []),
      ...SHELVES.map(({ title, intro, products }) => ({
        title,
        intro,
        cards: cards.filter((card) => card.product && (products as readonly string[]).includes(card.product)),
      })),
    ],
  };
}

export function meta({ data }: Route.MetaArgs) {
  const origin = data?.origin ?? "";
  const url = `${origin}${paths.blog}`;
  const articles = data?.shelves.flatMap((shelf) => shelf.cards) ?? [];
  return [
    { title: pageTitle(TITLE) },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    ...SHARED_SOCIAL_META,
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          organizationJsonLd(origin),
          {
            "@type": "Blog",
            "@id": `${url}#blog`,
            name: "Блог на STOYKOVMED",
            url,
            inLanguage: "bg",
            publisher: { "@id": `${origin}/#organization` },
            blogPost: articles.map(({ slug, title, datePublished }) => ({
              "@type": "BlogPosting",
              headline: title,
              url: `${origin}${paths.article(slug)}`,
              datePublished,
            })),
          },
        ],
      },
    },
  ];
}

export default function BlogIndex({ loaderData }: Route.ComponentProps) {
  return (
    <div className="bg-background text-foreground">
      <header className={cn(CONTAINER, "pt-12 pb-10 min-[900px]:pt-20 min-[900px]:pb-14")}>
        <h1 className="max-w-200 text-[clamp(38px,5vw,64px)] leading-[1.02] tracking-[-0.01em] text-balance">
          {TITLE}
        </h1>
        <p className="mt-5 max-w-170 text-[17px]/relaxed text-muted-foreground min-[900px]:text-lg/relaxed">
          {DESCRIPTION}
        </p>
        <Link
          to={paths.editorial}
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline"
        >
          Как пишем и проверяваме статиите
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </header>

      {loaderData.shelves.map(({ title, intro, cards }) => (
        <section key={title} className={CONTAINER}>
          {/* The rule sits inside the padding, so it starts on the text's left line. */}
          <div className="border-t py-12 min-[900px]:py-16">
            <h2 className="text-[clamp(30px,3.4vw,44px)] leading-[1.05]">{title}</h2>
            {intro && <p className="mt-3 max-w-170 text-[17px]/relaxed text-muted-foreground">{intro}</p>}
            {/* Three across, except a shelf that would leave one card alone on its last row. */}
            <div
              className={cn(
                "mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2",
                cards.length % 3 === 1 ? "lg:grid-cols-2" : "lg:grid-cols-3",
              )}
            >
              {cards.map((card) => (
                <ArticleCard key={card.slug} card={card} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
