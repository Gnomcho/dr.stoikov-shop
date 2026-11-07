import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { ArticleMeta } from "./blog";
import { cardsForProduct } from "./blog.server";

// The blog's content rules: what the SEO brief and the EU claims rules ask of every article.

const metas = import.meta.glob<ArticleMeta>("../content/blog/*.meta.json", { eager: true, import: "default" });
const bodies = import.meta.glob<string>("../content/blog/*.md", { eager: true, query: "?raw", import: "default" });

const slugOf = (path: string) => path.replace(/^.*\//, "").replace(/\.meta\.json$|\.md$/, "");
const articles = Object.entries(metas).map(([path, meta]) => ({ fileSlug: slugOf(path), meta }));
const slugs = new Set(articles.map(({ meta }) => meta.slug));
const bodyOf = (slug: string) => bodies[`../content/blog/${slug}.md`] ?? "";

// Words a food supplement's marketing may not use: medicinal claims and hype (Reg. 1924/2006, docs/BRAND.md).
// `\b` only knows Latin letters, so whole Bulgarian words are bounded by lookarounds.
const wholeWord = (pattern: string) => new RegExp(`(?<![а-яё])(${pattern})(?![а-яё])`, "iu");
const FORBIDDEN = [
  /лекува/iu,
  /предпазва от/iu,
  /помага при/iu,
  /детокс/iu,
  wholeWord("бори|борят"),
  wholeWord("чудо|чудеса|чудотворн[а-я]*"),
  wholeWord("мощ(ен|на|но|ни)"),
];

/** A keyword's significant words, as 5-letter stems, so Bulgarian inflections still match. */
const stems = (keyword: string) =>
  keyword
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 3)
    .map((word) => word.slice(0, 5));
const mentions = (text: string, keyword: string) => stems(keyword).every((stem) => text.toLowerCase().includes(stem));

describe("blog content", () => {
  it("lists no articles on BURN's product page", () => {
    expect(cardsForProduct("burn")).toEqual([]);
  });

  it("pairs every metadata file with a body", () => {
    expect(Object.keys(bodies).map(slugOf).sort()).toEqual(articles.map(({ fileSlug }) => fileSlug).sort());
  });

  describe.each(articles)("$fileSlug", ({ fileSlug, meta }) => {
    const body = bodyOf(meta.slug);
    const firstWords = body.split(/\s+/).slice(0, 100).join(" ");

    it("has a Latin slug matching its file name", () => {
      expect(meta.slug).toBe(fileSlug);
      expect(meta.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    });

    it("fits the meta tags into what search results show", () => {
      expect(meta.metaTitle.length).toBeLessThanOrEqual(47);
      expect(meta.description.length).toBeGreaterThanOrEqual(130);
      expect(meta.description.length).toBeLessThanOrEqual(150);
      expect(meta.description).not.toMatch(/["„“]/);
    });

    it("uses the primary keyword in the title, meta tags and opening", () => {
      expect(mentions(meta.title, meta.primaryKeyword)).toBe(true);
      expect(mentions(meta.metaTitle, meta.primaryKeyword)).toBe(true);
      expect(mentions(meta.description, meta.primaryKeyword)).toBe(true);
      expect(mentions(firstWords, meta.primaryKeyword)).toBe(true);
    });

    it("covers the topic, with its sources and questions", () => {
      expect(body.split(/\s+/).length).toBeGreaterThanOrEqual(1400);
      expect(body).not.toMatch(/^# /m);
      expect(meta.sources.length).toBeGreaterThanOrEqual(5);
      for (const { url } of meta.sources) expect(url).toMatch(/^https:\/\//);
      expect(meta.faq.length).toBeGreaterThanOrEqual(4);
      expect(meta.faq.length).toBeLessThanOrEqual(6);
    });

    it("links only to articles that exist, and to its product", () => {
      for (const slug of meta.related) expect(slugs).toContain(slug);
      expect(["deflamax", "skinProtocol", "burn"]).toContain(meta.product);
      for (const [, path] of body.matchAll(/\]\((\/blog\/[^)#]+)/g))
        expect(slugs).toContain(path!.slice("/blog/".length));
    });

    it("never sends readers to BURN, which has no authorised claim", () => {
      expect(body).not.toMatch(/\/products\/burn/);
    });

    it("makes no medicinal or hype claims", () => {
      const text = [
        body,
        meta.title,
        meta.description,
        ...meta.faq.flatMap(({ question, answer }) => [question, answer]),
      ];
      for (const pattern of FORBIDDEN) for (const part of text) expect(part).not.toMatch(pattern);
    });

    it("has its hero image", () => {
      expect(existsSync(new URL(`../assets/images/blog/${meta.image}.jpg`, import.meta.url))).toBe(true);
    });
  });
});
