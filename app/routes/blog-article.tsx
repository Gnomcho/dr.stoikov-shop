import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { ArticleCard } from "~/components/blog/article-card";
import { ShopifyArticle } from "~/components/blog/shopify-article";
import { buttonVariants } from "~/components/ui/button";
import { articleImage, AUTHOR, formatDate, TOPICS } from "~/lib/blog";
import { articleBySlug, ARTICLES, promotesProduct, renderArticle, toCard } from "~/lib/blog.server";
import { resizedImage } from "~/lib/images";
import { CONTAINER } from "~/lib/layout";
import { pageTitle } from "~/lib/meta";
import { organizationJsonLd, SHARED_SOCIAL_META } from "~/lib/organization";
import { paths } from "~/lib/paths";
import { type ProtocolKey, PROTOCOLS } from "~/lib/protocols";
import { articleSegments, latestShopifyArticles, shopifyArticle, toShopifyCard } from "~/lib/shopify-blog.server";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/blog-article";

export async function loader({ params, request, context }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const article = articleBySlug(params.slug);

  if (!article) {
    // Not in the repo, so maybe published in the Shopify admin. A repo article wins if both use the same slug.
    const storefront = context.get(storefrontClientContext);
    const [published, latest] = await Promise.all([
      shopifyArticle(storefront, params.slug),
      latestShopifyArticles(storefront),
    ]);
    if (!published) throw new Response("Not Found", { status: 404 });
    return {
      kind: "shopify" as const,
      article: toShopifyCard(published),
      seo: { title: published.seo?.title, description: published.seo?.description },
      segments: articleSegments(published.contentHtml),
      // The newest other articles, then the repo's.
      related: [
        ...latest.filter(({ handle }) => handle !== published.handle).map(toShopifyCard),
        ...ARTICLES.map(toCard),
      ].slice(0, 3),
      origin,
    };
  }

  const related = article.related.flatMap((slug) => {
    const relatedArticle = articleBySlug(slug);
    return relatedArticle ? [toCard(relatedArticle)] : [];
  });
  return {
    kind: "repo" as const,
    article,
    ...renderArticle(article.slug),
    related,
    promotesProduct: promotesProduct(article.product),
    origin,
  };
}

const breadcrumbJsonLd = (origin: string, title: string, url: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Начало", item: `${origin}/` },
    { "@type": "ListItem", position: 2, name: "Блог", item: `${origin}${paths.blog}` },
    { "@type": "ListItem", position: 3, name: title, item: url },
  ],
});

/** An article from the Shopify admin: its SEO fields if the author filled them in, else its title and excerpt. */
function shopifyArticleMeta(data: Extract<Route.ComponentProps["loaderData"], { kind: "shopify" }>) {
  const { article, seo, origin } = data;
  const url = `${origin}${paths.article(article.slug)}`;
  const description = seo.description || article.excerpt;
  const image = article.image && typeof article.image === "object" ? resizedImage(article.image.url, 1200) : undefined;

  return [
    { title: pageTitle(seo.title || article.title) },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "article" },
    { property: "og:title", content: article.title },
    { property: "og:description", content: description },
    { property: "og:locale", content: "bg_BG" },
    ...SHARED_SOCIAL_META,
    ...(image ? [{ property: "og:image", content: image }] : []),
    { property: "article:published_time", content: article.datePublished },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          organizationJsonLd(origin),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: article.title,
            description,
            ...(image ? { image } : {}),
            datePublished: article.datePublished,
            inLanguage: "bg",
            mainEntityOfPage: url,
            author: { "@id": `${origin}/#organization` },
            publisher: { "@id": `${origin}/#organization` },
          },
          breadcrumbJsonLd(origin, article.title, url),
        ],
      },
    },
  ];
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: pageTitle() }];
  if (data.kind === "shopify") return shopifyArticleMeta(data);
  const { article, origin } = data;
  const url = `${origin}${paths.article(article.slug)}`;
  const imageSrc = articleImage(article.image)?.image.fallback.src;
  const image = imageSrc ? new URL(imageSrc, origin).href : undefined;

  return [
    { title: pageTitle(article.metaTitle) },
    { name: "description", content: article.description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "article" },
    { property: "og:title", content: article.title },
    { property: "og:description", content: article.description },
    { property: "og:locale", content: "bg_BG" },
    ...SHARED_SOCIAL_META,
    ...(image ? [{ property: "og:image", content: image }] : []),
    { property: "article:published_time", content: article.datePublished },
    ...(article.dateModified ? [{ property: "article:modified_time", content: article.dateModified }] : []),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          organizationJsonLd(origin),
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: article.title,
            description: article.description,
            ...(image ? { image } : {}),
            datePublished: article.datePublished,
            dateModified: article.dateModified ?? article.datePublished,
            inLanguage: "bg",
            mainEntityOfPage: url,
            keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(", "),
            author: { "@id": `${origin}/#organization` },
            publisher: { "@id": `${origin}/#organization` },
            citation: article.sources.map(({ url: sourceUrl }) => sourceUrl),
          },
          breadcrumbJsonLd(origin, article.title, url),
        ],
      },
    },
  ];
}

/** The product whose ingredients the article covers: facts only, its authorised claim and its cautions. */
function ProductNote({ productKey }: { productKey: ProtocolKey }) {
  const protocol = PROTOCOLS.find(({ key }) => key === productKey);
  if (!protocol) return null;
  const { handle, name, descriptor, ingredients, dose, supply, claim, cautions, Jar } = protocol;

  return (
    // On phones the jar sits beside the name only and the rest runs the full width below, as on the product cards.
    <aside
      aria-label={`Продукт: ${name}`}
      className="my-12 grid grid-cols-[5rem_minmax(0,1fr)] gap-x-5 border bg-card p-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:p-6"
    >
      <div className="flex items-end justify-center bg-ivory-deep pt-3 sm:row-span-2">
        <Jar alt="" sizes="70px" className="h-24 w-auto sm:h-28" />
      </div>
      <div className="self-center sm:self-start">
        <p className="text-sm text-muted-foreground">Хранителна добавка, {supply}</p>
        <p className="mt-1 font-serif text-2xl/tight font-medium tracking-[0.03em] sm:text-[28px]/tight">{name}</p>
        <p className="mt-1 text-[15px] text-muted-foreground">{descriptor}</p>
      </div>
      <div className="col-span-2 mt-4 sm:col-span-1 sm:col-start-2 sm:mt-0">
        <p className="text-[15px]/relaxed sm:mt-3">
          <span className="font-medium">Съставки:</span> {ingredients}. <span className="font-medium">Прием:</span>{" "}
          {dose}.
        </p>
        {claim && <p className="mt-2 text-sm/relaxed text-muted-foreground">{claim}*</p>}
        <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-sm/relaxed text-muted-foreground">
          {cautions.map((caution) => (
            <li key={caution}>{caution}</li>
          ))}
        </ul>
        <Link
          to={paths.product(handle)}
          className={buttonVariants({ variant: "ink-outline", size: "cta-sm", className: "mt-4" })}
        >
          Вижте {name}
        </Link>
        {claim && <p className="mt-3 text-[13px] text-muted-foreground">* Разрешена здравна претенция.</p>}
      </div>
    </aside>
  );
}

function TableOfContents({ toc }: { toc: { id: string; text: string }[] }) {
  return (
    <ol className="mt-2 flex flex-col gap-2 text-[15px]/snug">
      {toc.map(({ id, text }) => (
        <li key={id}>
          <a href={`#${id}`} className="text-muted-foreground hover:text-brand">
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function BlogArticle({ loaderData }: Route.ComponentProps) {
  if (loaderData.kind === "shopify") {
    return <ShopifyArticle article={loaderData.article} segments={loaderData.segments} related={loaderData.related} />;
  }
  const { article, html, toc, minutes, related, promotesProduct } = loaderData;
  const hero = articleImage(article.image);
  const Hero = hero?.default;

  return (
    <article className="bg-background text-foreground">
      <header className={cn(CONTAINER, "pt-8 min-[900px]:pt-12")}>
        <nav aria-label="Навигационна пътека" className="mb-8 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <Link to={paths.home} className="hover:text-brand">
                Начало
              </Link>
              <span aria-hidden> /</span>
            </li>
            <li>
              <Link to={paths.blog} className="hover:text-brand">
                Блог
              </Link>
            </li>
          </ol>
        </nav>
        <div className="max-w-200">
          <h1 className="text-[clamp(34px,4.6vw,58px)] leading-[1.04] tracking-[-0.01em] text-balance">
            {article.title}
          </h1>
          <p className="mt-5 text-[17px]/relaxed text-muted-foreground min-[900px]:text-lg/relaxed">
            {article.excerpt}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            <Link to={paths.editorial} className="underline underline-offset-2 hover:text-brand">
              {AUTHOR}
            </Link>
            , <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
            <br />
            {TOPICS[article.product]}, {minutes} мин четене
            {article.dateModified && (
              <>
                , последна проверка: <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
              </>
            )}
          </p>
        </div>
        {Hero && (
          <Hero
            alt={article.imageAlt}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1240px) 1160px, calc(100vw - 40px)"
            className="mt-10 aspect-3/2 w-full object-cover min-[900px]:aspect-21/9"
          />
        )}
      </header>

      <div className={cn(CONTAINER, "grid gap-10 py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:py-16")}>
        {toc.length > 0 && (
          <nav aria-label="Съдържание" className="lg:sticky lg:top-24 lg:self-start">
            {/* Closed on phones, so the article starts on the first screen; always open beside it on desktop. */}
            <details className="group border-y py-3 lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                Съдържание
                <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <TableOfContents toc={toc} />
            </details>
            <div className="max-lg:hidden">
              <p className="mb-2 text-[15px] font-medium">Съдържание</p>
              <TableOfContents toc={toc} />
            </div>
          </nav>
        )}

        <div className="max-w-170 min-w-0">
          {/* Written in the repo (app/content/blog) and rendered on the server. */}
          <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

          {promotesProduct && <ProductNote productKey={article.product} />}

          {article.faq.length > 0 && (
            <section aria-labelledby="faq" className="mt-12">
              <h2 id="faq" className="mb-6 text-[clamp(28px,3vw,38px)] leading-tight">
                Често задавани въпроси
              </h2>
              <div className="border-t">
                {article.faq.map(({ question, answer }) => (
                  <details key={question} className="group border-b">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                      {question}
                      <ChevronDown
                        aria-hidden
                        className="size-5 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-open:rotate-180"
                      />
                    </summary>
                    <p className="pb-5 text-base/relaxed text-muted-foreground">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {article.sources.length > 0 && (
            <section aria-labelledby="sources" className="mt-12">
              <h2 id="sources" className="mb-4 text-[clamp(24px,2.4vw,30px)] leading-tight">
                Източници
              </h2>
              <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm/relaxed text-muted-foreground">
                {article.sources.map(({ title, publisher, year, url }) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener"
                      className="text-foreground underline underline-offset-2 hover:text-brand"
                    >
                      {title}
                    </a>
                    . {publisher}, {year}.
                  </li>
                ))}
              </ol>
            </section>
          )}

          <p className="mt-10 border-t pt-6 text-sm/relaxed text-muted-foreground">
            Статията е с информационна цел и не замества съвет от лекар или фармацевт. Хранителните добавки не са
            лекарства и не са предназначени да диагностицират, лекуват или предотвратяват заболявания. Не заместват
            разнообразното и балансирано хранене и здравословния начин на живот.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t bg-ivory-deep">
          <div className={cn(CONTAINER, "py-12 min-[900px]:py-16")}>
            <h2 id="related" className="mb-8 text-[clamp(28px,3vw,38px)] leading-tight">
              Прочетете още
            </h2>
            <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((card) => (
                <ArticleCard key={card.slug} card={card} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
