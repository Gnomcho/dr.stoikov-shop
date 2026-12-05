import type { OptimizedImage, OptimizedImageData } from "~/components/ui/picture";
import type { ProtocolKey } from "~/lib/protocols";

/**
 * The blog lives in the repo: `app/content/blog/<slug>.md` holds an article's body and `<slug>.meta.json` its
 * metadata, both checked by `blog.test.ts`. Both are read on the server (`blog.server.ts`); this module holds what the
 * browser needs too.
 */
export interface ArticleMeta {
  slug: string;
  /** The H1. */
  title: string;
  /** The `<title>` before „ – STOYKOVMED“ is appended: at most 47 characters. */
  metaTitle: string;
  /** 130–150 characters. */
  description: string;
  /** For article cards. */
  excerpt: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** The product whose ingredients the article covers. */
  product: ProtocolKey;
  /** Basename of the hero image in `app/assets/images/blog/`. */
  image: string;
  imageAlt: string;
  datePublished: string;
  dateModified?: string;
  faq: { question: string; answer: string }[];
  sources: { title: string; publisher: string; year: number; url: string }[];
  related: string[];
}

/** The byline on every article; its link explains how the articles are written and checked. */
export const AUTHOR = "Екипът на STOYKOVMED";

/** An image hosted by Shopify, such as an article's from the admin. */
export interface RemoteImage {
  url: string;
  width?: number | null;
  height?: number | null;
}

/** What an article card needs, as loaders send it to the browser: a repo article, or one published in Shopify. */
export interface ArticleCard {
  slug: string;
  title: string;
  excerpt: string;
  /** The label above the title: the repo article's shelf, or the Shopify article's first tag. */
  topic: string;
  /** The repo article's product, which picks its shelf. */
  product?: ProtocolKey;
  /** A repo image's basename in `app/assets/images/blog/`, or a Shopify image. */
  image: string | RemoteImage | null;
  imageAlt: string;
  datePublished: string;
  minutes: number;
}

/** Which shelf an article sits on. BURN's isn't named after an effect: it has no authorised claim. */
export const TOPICS: Record<ProtocolKey, string> = {
  skinProtocol: "Кожа",
  deflamax: "Съставки",
  burn: "Съставки",
};

const imageModules = import.meta.glob<{ default: OptimizedImage; image: OptimizedImageData }>(
  "../assets/images/blog/*.jpg",
  { eager: true, query: "?widths=480;800;1200;1600&optimized" },
);

/** The hero image of an article, as a `<picture>` component and its data, or undefined until it's added. */
export const articleImage = (name: string) => imageModules[`../assets/images/blog/${name}.jpg`];

const MONTHS = [
  "януари",
  "февруари",
  "март",
  "април",
  "май",
  "юни",
  "юли",
  "август",
  "септември",
  "октомври",
  "ноември",
  "декември",
];

/** „7 ноември 2026 г.“ Built by hand so server and browser print the same text. */
export function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[(month ?? 1) - 1]} ${year} г.`;
}
