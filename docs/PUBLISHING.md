# Publishing an article from the Shopify admin

Weekly articles are written in the Shopify admin, with no developer involved. They appear on `/blog` under
„Най-новото“, newest first, and each gets its own page at `/blog/<handle>`. The 10 articles in `app/content/blog`
stay where they are: they carry checked sources and an FAQ, and tests enforce their rules. The checklist below is
the same discipline for articles from the admin, which no test checks.

## Where

Shopify admin → **Online Store → Blog posts → Add blog post**, blog **„Новини“**
(`SHOPIFY_BLOG` in `app/lib/shopify-blog.server.ts`). Only articles set to **Visible** appear on the site.

## The fields

| Field                                  | What the site does with it                              | Rule                                                                                                                                              |
| -------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title                                  | The page's H1 and the card's title                      | A question or a plain statement, the way people search: „Колаген за кожа: какво показват изследванията“.                                          |
| Content                                | The article body                                        | Headings start at **Heading 2**. Colours, fonts and pasted styles are removed, so don't spend time on them.                                       |
| Excerpt                                | The card text and the search-result description         | **155 characters at most.** Without an excerpt the site cuts the opening paragraph.                                                               |
| Image                                  | The wide image at the top and the card photo            | Landscape, at least 1600 px wide. Fill in the alt text in Bulgarian: what the photo shows.                                                        |
| Tags                                   | The **first** tag is the label above the title on cards | One or two words: „Кожа“, „Сън“, „Етикети“. Without tags the label is „Статия“.                                                                   |
| Search engine listing → **URL handle** | The address: `drstoykov.net/blog/<handle>`              | **Set it by hand, in Latin letters** (Shopify fills it with Cyrillic). Two to four words, official transliteration: „Сън и кожа“ → `san-i-kozha`. |
| Search engine listing → Page title     | The browser tab and the search result title             | Optional, 47 characters at most („ – STOYKOVMED“ is added).                                                                                       |

**Never change a handle once a clip or a post has linked to it.** The link would break. The site redirects Shopify's own
article addresses (`/blogs/новини/<handle>`, which the admin's „View“ button opens) to `/blog/<handle>`.

## Videos

Upload the clip to YouTube, then either paste its link **alone on its own line**, or use the editor's **Insert video**.
Both become a player that loads nothing from YouTube until the reader presses play. YouTube Shorts links play in a
vertical frame. A YouTube link inside a sentence stays a link.

## What an article may say

The same rules as the repo's articles (`app/lib/blog.test.ts`, `docs/BRAND.md`):

- Formal „вие“, calm and precise. No hype: „чудо“, „мощен“, „гарантиран ефект“.
- **No medicinal claims.** Never „лекува“, „предпазва от“, „помага при“, „бори“, „детокс“, or any disease the reader
  could treat with a supplement.
- **No product effects.** An article may explain an ingredient and what research shows; it must not say what our
  products do, and it carries no product links or prices. Authorised health claims appear only on product pages, word
  for word.
- **Never BURN**, by name or by link.
- Every factual statement about research links its source (a study, EFSA, a health authority), in the text.
- Links say where they lead („проучването на EFSA за кофеина“), never „тук“.
- Images: ours, licensed, or generated for the article. A generated image never shows a real person or passes for our
  products.
- Note who wrote the article in the admin's author field. The site's byline stays „Екипът на STOYKOVMED“; a
  „Медицинска проверка“ line is added only after д-р Стойков has actually reviewed the text.
- Health topics go to д-р Стойков for review before publishing.

## Clips that say „научете повече“

Link to `drstoykov.net/blog/<handle>`. The site lists new articles in `sitemap.xml` with their date, so search
engines find them without anything else to do.
