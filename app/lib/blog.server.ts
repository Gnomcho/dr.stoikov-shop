import { Marked, Renderer, type Tokens } from "marked";
import { type ArticleCard, type ArticleMeta, TOPICS } from "~/lib/blog";
import type { ProtocolKey } from "~/lib/protocols";

const metaModules = import.meta.glob<ArticleMeta>("../content/blog/*.meta.json", { eager: true, import: "default" });
const bodies = import.meta.glob<string>("../content/blog/*.md", { eager: true, query: "?raw", import: "default" });

const bodyOf = (slug: string) => bodies[`../content/blog/${slug}.md`] ?? "";

// The order the articles were planned in, which the blog lists them in when they share a date.
const PLAN = [
  "kolagen-za-kozha",
  "kolagen-ili-hialuronova-kiselina",
  "hialuronova-kiselina-za-piene",
  "dobavki-za-kosa-kozha-i-nokti",
  "kurkuma-polzi-i-vredi",
  "bosvelia-polzi-i-protivopokazania",
  "kvercetin-za-kakvo-pomaga",
  "resveratrol-polzi-i-vredi",
  "astaksantin-za-kakvo-pomaga",
  "berberin-za-otslabvane",
];

/** Every article with a body, newest first. */
export const ARTICLES = Object.values(metaModules)
  .filter((article) => bodyOf(article.slug))
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || PLAN.indexOf(a.slug) - PLAN.indexOf(b.slug));

export const articleBySlug = (slug: string) => ARTICLES.find((article) => article.slug === slug);

/** At about 200 words a minute, the usual pace for reading Bulgarian on screen. */
const readingMinutes = (markdown: string) => Math.max(1, Math.round(markdown.split(/\s+/).length / 200));

export const toCard = ({
  slug,
  title,
  excerpt,
  product,
  image,
  imageAlt,
  datePublished,
}: ArticleMeta): ArticleCard => ({
  slug,
  title,
  excerpt,
  topic: TOPICS[product],
  product,
  image,
  imageAlt,
  datePublished,
  minutes: readingMinutes(bodyOf(slug)),
});

/**
 * Whether articles may point readers to the product. BURN has no authorised claim, so the berberine article must never
 * read as an advert for it: no product box there, and BURN's page doesn't list it.
 */
export const promotesProduct = (product: ProtocolKey) => product !== "burn";

export const cardsForProduct = (product: ProtocolKey) =>
  promotesProduct(product) ? ARTICLES.filter((article) => article.product === product).map(toCard) : [];

// Official Bulgarian transliteration, so heading anchors read as Latin words.
const LATIN: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "sht",
  ъ: "a",
  ь: "y",
  ю: "yu",
  я: "ya",
};

export function slugify(text: string) {
  return [...text.toLowerCase()]
    .map((char) => LATIN[char] ?? char)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Plain text of an inline Markdown heading. */
const plain = (markdown: string) => markdown.replace(/[*_`[\]]|\(.*?\)/g, "").trim();

const markdown = new Marked({ gfm: true });
markdown.use({
  renderer: {
    heading({ tokens, depth, text }: Tokens.Heading) {
      return `<h${depth} id="${slugify(plain(text))}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
    // Tables scroll sideways inside their own box on phones instead of widening the page.
    // Focusable and labelled, so keyboard users can scroll it too.
    table(token: Tokens.Table) {
      const label = token.header.map((cell) => plain(cell.text)).join(", ");
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="Таблица: ${label.replace(/"/g, "&quot;")}">${Renderer.prototype.table.call(this, token)}</div>\n`;
    },
    link({ href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const titleAttribute = title ? ` title="${title}"` : "";
      return /^https?:\/\//.test(href)
        ? `<a href="${href}"${titleAttribute} target="_blank" rel="noopener">${text}</a>`
        : `<a href="${href}"${titleAttribute}>${text}</a>`;
    },
  },
});

/** An article's body as HTML, with the table of contents built from its `##` headings. */
export function renderArticle(slug: string) {
  const source = bodyOf(slug);
  const toc = markdown
    .lexer(source)
    .filter((token): token is Tokens.Heading => token.type === "heading" && token.depth === 2)
    .map(({ text }) => ({ id: slugify(plain(text)), text: plain(text) }));

  return { html: markdown.parse(source, { async: false }), toc, minutes: readingMinutes(source) };
}
