import { gql } from "@shopify/hydrogen";
import type { ArticleCard } from "~/lib/blog";
import type { RequestStorefrontClient } from "~/lib/storefront";

/**
 * Articles the team publishes in the Shopify admin (Online Store > Blog posts), shown on `/blog` beside the repo's own.
 * This is Shopify's handle for the store's blog, „Новини“. `docs/PUBLISHING.md` has the authors' checklist.
 */
export const SHOPIFY_BLOG = "новини";

/** How many of the newest articles the blog index and the sitemap list. */
const LATEST = 24;

const ARTICLE_CARD_FRAGMENT = gql(`
  fragment ShopifyArticleCard on Article {
    handle
    title
    excerpt
    contentHtml
    publishedAt
    tags
    image {
      url
      altText
      width
      height
    }
  }
`);

const LATEST_ARTICLES_QUERY = gql(
  `
    query LatestArticles($blog: String!, $first: Int!) {
      blog(handle: $blog) {
        articles(first: $first, sortKey: PUBLISHED_AT, reverse: true) {
          nodes {
            ...ShopifyArticleCard
          }
        }
      }
    }
  `,
  [ARTICLE_CARD_FRAGMENT],
);

const ARTICLE_QUERY = gql(
  `
    query ShopifyArticle($blog: String!, $handle: String!) {
      blog(handle: $blog) {
        articleByHandle(handle: $handle) {
          ...ShopifyArticleCard
          authorV2 {
            name
          }
          seo {
            title
            description
          }
        }
      }
    }
  `,
  [ARTICLE_CARD_FRAGMENT],
);

type ArticleNode = {
  handle: string;
  title: string;
  excerpt?: string | null;
  contentHtml: string;
  publishedAt: string;
  tags: string[];
  image?: { url: string; altText?: string | null; width?: number | null; height?: number | null } | null;
};

const textOf = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** The same reading speed as the repo's articles. */
const readingMinutes = (html: string) => Math.max(1, Math.round(textOf(html).split(" ").length / 200));

/** The excerpt, or the opening of the text cut at a word, for cards and the meta description. */
export const excerptOf = ({ excerpt, contentHtml }: Pick<ArticleNode, "excerpt" | "contentHtml">) => {
  const text = textOf(excerpt || contentHtml);
  if (text.length <= 155) return text;
  return `${text.slice(0, 154).replace(/\s+\S*$/, "")}…`;
};

export const toShopifyCard = (article: ArticleNode): ArticleCard => ({
  slug: article.handle,
  title: article.title,
  excerpt: excerptOf(article),
  topic: article.tags[0] ?? "Статия",
  image: article.image ? { url: article.image.url, width: article.image.width, height: article.image.height } : null,
  imageAlt: article.image?.altText ?? "",
  datePublished: article.publishedAt.slice(0, 10),
  minutes: readingMinutes(article.contentHtml),
});

/** The newest published articles, or none if the blog can't be read: the repo's articles still show. */
export async function latestShopifyArticles(storefront: RequestStorefrontClient) {
  try {
    const { data } = await storefront.graphql(LATEST_ARTICLES_QUERY, {
      variables: { blog: SHOPIFY_BLOG, first: LATEST },
    });
    return data?.blog?.articles.nodes ?? [];
  } catch {
    return [];
  }
}

export async function shopifyArticle(storefront: RequestStorefrontClient, handle: string) {
  const { data } = await storefront.graphql(ARTICLE_QUERY, { variables: { blog: SHOPIFY_BLOG, handle } });
  return data?.blog?.articleByHandle ?? null;
}

export type ArticleSegment = { kind: "html"; html: string } | { kind: "video"; id: string; vertical: boolean };

const YOUTUBE = String.raw`(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:embed\/|shorts\/|watch\?v=)|youtu\.be\/)([\w-]{11})`;

/**
 * A YouTube video in the body: the editor's embed (an iframe), or a link alone in its paragraph, as the URL itself or
 * as the link's text.
 */
const VIDEO = new RegExp(
  [
    String.raw`<iframe\b[^>]*\bsrc="https?:\/\/${YOUTUBE}[^"]*"[^>]*>\s*<\/iframe>`,
    String.raw`<p>\s*<a\b[^>]*\bhref="https?:\/\/${YOUTUBE}[^"]*"[^>]*>[^<]*<\/a>\s*<\/p>`,
    String.raw`<p>\s*https?:\/\/${YOUTUBE}[^\s<]*\s*<\/p>`,
  ].join("|"),
  "gi",
);

/**
 * Removes what the admin's editor can carry in that the site's styles should decide: scripts, styles, frames, inline
 * styles and handlers. The authors are the store's staff, so this keeps pages consistent rather than guarding against
 * attackers. The H1 is the title, so headings in the body start at H2.
 */
export function cleanArticleHtml(html: string) {
  return html
    .replace(/<(script|style|iframe|object|embed|form)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|link|meta)\b[^>]*>/gi, "")
    .replace(/\s(?:style|on\w+)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/<(\/?)h1\b/gi, "<$1h2");
}

/** The body as cleaned HTML, split around its YouTube videos so each can render as a player. */
export function articleSegments(html: string): ArticleSegment[] {
  const segments: ArticleSegment[] = [];
  let last = 0;
  const pushHtml = (chunk: string) => {
    const cleaned = cleanArticleHtml(chunk).trim();
    if (cleaned) segments.push({ kind: "html", html: cleaned });
  };
  for (const match of html.matchAll(VIDEO)) {
    pushHtml(html.slice(last, match.index));
    const id = match.slice(1).find(Boolean)!;
    segments.push({ kind: "video", id, vertical: /\/shorts\//i.test(match[0]) });
    last = match.index + match[0].length;
  }
  pushHtml(html.slice(last));
  return segments;
}
