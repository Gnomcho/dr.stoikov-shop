import { describe, expect, it } from "vitest";
import { articleSegments, cleanArticleHtml, excerptOf } from "./shopify-blog.server";

describe("cleanArticleHtml", () => {
  it("drops scripts, styles, frames, inline styles and handlers", () => {
    const html =
      '<style>.x{color:red}</style><p style="color:red" onclick="x()">Текст</p><script>alert(1)</script><iframe src="https://example.com"></iframe>';
    expect(cleanArticleHtml(html)).toBe("<p>Текст</p>");
  });

  it("turns an H1 in the body into an H2, since the title is the page's H1", () => {
    expect(cleanArticleHtml("<h1>Заглавие</h1>")).toBe("<h2>Заглавие</h2>");
  });
});

describe("articleSegments", () => {
  it.each([
    ['<iframe width="560" src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=x" allowfullscreen></iframe>', false],
    ['<p><a href="https://youtu.be/dQw4w9WgXcQ">https://youtu.be/dQw4w9WgXcQ</a></p>', false],
    ["<p>https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3</p>", false],
    ['<p><a href="https://youtube.com/shorts/dQw4w9WgXcQ?feature=share">Видео</a></p>', true],
  ])("finds the video in %s", (html, vertical) => {
    expect(articleSegments(`<p>Преди</p>${html}<p>След</p>`)).toEqual([
      { kind: "html", html: "<p>Преди</p>" },
      { kind: "video", id: "dQw4w9WgXcQ", vertical },
      { kind: "html", html: "<p>След</p>" },
    ]);
  });

  it("leaves a YouTube link inside a sentence as a link", () => {
    const html = '<p>Вижте <a href="https://youtu.be/dQw4w9WgXcQ">видеото</a> за повече.</p>';
    expect(articleSegments(html)).toEqual([{ kind: "html", html }]);
  });
});

describe("excerptOf", () => {
  it("prefers the excerpt", () => {
    expect(excerptOf({ excerpt: "Кратко.", contentHtml: "<p>Дълго</p>" })).toBe("Кратко.");
  });

  it("otherwise cuts the text at a word within 155 characters", () => {
    const text = excerptOf({ excerpt: null, contentHtml: `<p>${"дума ".repeat(60)}</p>` });
    expect(text.length).toBeLessThanOrEqual(155);
    expect(text.endsWith("дума…")).toBe(true);
  });
});
