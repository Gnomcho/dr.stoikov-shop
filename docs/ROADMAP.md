# drstoykov.net: audit and roadmap

Audit date: 6 November 2026. Covers the Hydrogen storefront in this repo (run locally against the real store,
`6kd1ae-88.myshopify.com`), compared with the live Liquid theme on drstoykov.net and with the store's data in the
Storefront API.

Effort: **S** is under half a day, **M** is 1–3 days, **L** is 1–2 weeks. Owner: **Dev**, **Content** (copy, photos,
admin data from the client) or **Decision** (the client has to choose first).

> Items marked ⚖️ are legal or regulatory points. They're flagged for the client to check with a lawyer or accountant;
> this isn't legal advice.

---

## Headline findings

1. **4 of the 5 header links lead nowhere useful.** `Наука зад формулата`, `Философия зад бранда` and `Контакти` show
   "Съдържанието на тази страница предстои", and `Новини` is an empty blog. On the live site those pages are full,
   long, hard-coded Liquid pages.
2. **The flagship product page is nearly empty.** Deflamax has no description in Shopify, so the new page shows a
   title, price, buttons and a delivery tab. The live page has a 1/2/3-pack selector (€56.99 / €104.99 / €139.99), five
   info tabs, full composition, usage, "who is it for", reviews and an FAQ.
3. **Checkout will link to pages that 404.** Shopify checkout links to `/policies/privacy-policy`, `/refund-policy`,
   `/shipping-policy` and `/terms-of-service` on the storefront domain. The Hydrogen app has no `/policies/*` route.
4. ⚖️ **Home page copy makes disease and medicinal claims** ("Спира хроничните възпаления", "Защитава от скрити
   инфекции, паразити и гъбички", "6 000× по-силен от витамин C"). The live product page already uses compliant EFSA
   wording ("Витамин А допринася за нормалната функция на имунната система*"), so the home page contradicts it.
5. ⚖️ **The ratings and reviews are hard-coded.** "4.8/5 (127 доволни пациенти)" sits next to stars filled to 4.2,
   and every hard-coded review carries a "Потвърден клиент" (verified customer) label.
6. **Contact and legal details contradict each other.** The footer says Sofia (ул. Академик Михаил Андреев 21). The
   registered office in the terms is Pleven (ул. Хан Крум 13). The doctor section says УМБАЛ Света Марина, Плевен. The
   phone numbers use 082, the Ruse area code. There's no email address anywhere.
7. **The product name "Dеflamax" contains a Cyrillic "е" (U+0435)**, both in the Shopify product title and in the
   menu. Searching for "Deflamax" (on Google, Google Shopping or the site search) won't match it.
8. **Local dev doesn't work.** `.env` points `PUBLIC_STORE_DOMAIN` at the preview store `4947vh-v0`, whose Online
   Store channel is locked. Every page returns a 500 ("Online Store channel is locked").

---

## Part 1: Audit by page

### Global header (`app/components/layout/site-header.tsx`)

- 🔴 `Наука зад формулата`, `Философия зад бранда`, `Контакти` lead to placeholder pages. `Новини` leads to an empty
  blog, and the live site doesn't link to it.
- 🟠 The links are hard-coded. Shopify's `main-menu` holds different items (`ПРОДУКТИ`, `УСЛУГИ` → blog,
  `КОНТАКТИ И ЛОКАЦИЯ`), so the client can't edit navigation from the admin, and the two menus have drifted apart.
- 🟠 The sticky header is 127px tall (36px bar + 90px), about 15% of an iPhone screen, on every page and at every
  scroll position.
- 🟠 The cart lives in the thin gold announcement bar rather than the main bar, which isn't where shoppers look for it.
  Its badge shows "0" even when the cart is empty.
- 🟡 The announcement text is 9px on mobile (`site-header.tsx:97`), too small to read.
- 🟡 No active state on nav links. `NavLink` sets `aria-current`, but nothing styles it.
- 🟡 The logo is a JPG blended with `mix-blend-screen` to fake transparency. It has no `width`/`height`, so it causes
  layout shift.
- 🟡 Brand mismatch: the logo reads "STOYKOVMED · Premium Aesthetics", the alt text says "Dr. Stoykov Plastic Surgery",
  and the shop is "Dr. Stoykov".
- 🟡 Products have no dropdown. The live Shopify menu lists the products under ПРОДУКТИ.
- 🟡 The mobile menu has only links. It's missing phone, socials and (later) the language switcher.
- 🟡 Two `<nav>` landmarks ("Основна" and "Допълнителна") for what is a single menu.

### Global footer (`app/components/layout/site-footer.tsx`)

- 🔴 ⚖️ No legal operator details: "Стойковмед" ЕООД, ЕИК 208615035, ДДС BG208615035, registered address and an email.
  The Bulgarian E-Commerce Act (ЗЕТ, чл. 4) requires them on the site.
- 🔴 No policy links (privacy, returns, shipping, terms) and no "Настройки на бисквитките" link to reopen consent.
- 🟠 The address and phone numbers conflict with the terms and the doctor section (see headline finding 6).
- 🟠 The blurb "Премиум грижа и естетична медицина от ново поколение" is clinic copy, not supplement-shop copy.
- 🟡 No payment or courier logos (Visa, Mastercard, Apple Pay, наложен платеж, Econt, Speedy) and no newsletter signup.
- 🟡 Social links are plain text. SuperDoc and Healee are booking links for the clinic, mixed in with the social links.

### Home (`app/routes/home.tsx`, `app/components/home/*`)

- 🔴 ⚖️ Disease and medicinal claims: `hero-section.tsx:8` ("Спира хроничните възпаления", "Мощен имунен бустер"),
  `home.tsx:33` ("паразити и гъбички"), `science-section.tsx:39` ("6 000×…, пресича кръвно-мозъчната бариера"), and
  "Without healthy cells, expensive procedures are just a temporary repair" in the doctor quote. Rewrite them in the
  compliant wording the live product page already uses.
- 🔴 ⚖️ The rating "4.8/5 (127 доволни пациенти)" (`hero-section.tsx:61`) doesn't match the stars, which are filled to
  84%, i.e. 4.2 (`:54`). Reviews are hard-coded and labelled "Потвърден клиент" (`reviews-section.tsx:50`).
- 🟠 The home page sells only Deflamax. SKIN PROTOCOL and BURN™ don't appear anywhere, and no price is shown.
- 🟠 The ingredient list conflicts with the other pages. The home page shows 6 (with astaxanthin and vitamins A+B2,
  without echinacea and leuzea). The formula page lists echinacea and leuzea. The product page says "9 активни
  съставки". Every "→ Изследване" link goes to the empty formula page.
- 🟠 Mobile hero: the text sits on top of the product jar and is hard to read, and the main CTA starts at y=878, below
  the fold on an iPhone 12 (844px). The layout relies on a 260px spacer (`mb-65`, `hero-section.tsx:37`).
- 🟠 The H1 doesn't name the product. The live hero's H1 is "DEFLAMAX BY DR. STOYKOV". The page title is just
  "Dr. Stoykov".
- 🟡 The page is 9,485px tall on mobile. The six ingredient cards alone take about 2,100px; a carousel or accordion
  would save space.
- 🟡 Emoji used as ingredient icons (🦐, 🍋, 🌳) look out of place in the premium design.
- 🟡 Bulgarian copy mixes straight quotes ("…") with „…“. Image alt text is in English ("Deflamax Longevity Effect").
- 🟡 Doctor E-E-A-T: give his full name (д-р Мартин Стойков), credentials and a link to an "about" section.
- 🟡 Missing sections that sell: how to take it and when to expect results, an FAQ, guarantee and returns, a
  newsletter.

### Catalog: `/collections/all` (`app/routes/collection.tsx`)

- 🟠 Three products in a 4-column grid (`collection.tsx:70`) leave an empty column on desktop.
- 🟠 ⚖️ The "Разпродажба" badge plus a strike-through price (BURN™ €49.99 → €29.99, SKIN PROTOCOL €34.99 → €29.99)
  needs the lowest price of the previous 30 days to comply with the Omnibus price rules.
- 🟡 Cards show only the title and price. Add a one-line benefit, a rating, and quick "Добави" for single-variant
  products.
- 🟡 No intro text, SEO description or `og:` tags. Dark cards on a white page look inconsistent with the black brand
  pages.
- 🟡 Admin: the stale collection `the-spade-formula` has 0 products and still resolves to a "Няма намерени продукти"
  page. `frontpage` is unused.

### Product pages (`app/routes/product.tsx`, `app/components/product/*`)

- 🔴 Deflamax has no content (see headline finding 2). It needs the pack selector, tabs (Подробности, Прием,
  Съставки, Безопасност, Доставка), composition per capsule, FAQ and reviews.
- 🔴 ⚖️ Mandatory food-supplement information must be visible before purchase (EU 1169/2011 art. 14,
  Наредба за хранителните добавки): full ingredients with amounts per daily dose, recommended dose, "не превишавайте
  препоръчителната дневна доза", "не е заместител на разнообразното хранене", "да се съхранява на място, недостъпно
  за деца", and allergens. Only the live Deflamax page has any of it, and only partly.
- 🟠 Dosage may conflict: the live formula page appears to say 1 capsule twice daily, while the product page says
  "1 веган капсула (дневна доза)". Verify against the label.
- 🟠 Photos: the main Deflamax image is a WhatsApp photo (853×1085). No product image has alt text except BURN™'s. On
  desktop the main image pushes the thumbnails below the fold.
- 🟠 No trust block next to the buy buttons (1–3 days delivery, наложен платеж, 14-day returns, a doctor-formulated
  badge) and no sticky add-to-cart on mobile.
- 🟠 No cross-sell. Deflamax, SKIN PROTOCOL and BURN™ are natural bundles.
- 🟡 Long descriptions (BURN™ is 6,300 characters) are dumped into one tab, which makes the page 9,155px on mobile.
  Structure them with metafields instead.
- 🟡 Typography: the H1 is set in Helvetica (`product.tsx:208` `font-sans`), the price in serif, and the home page is
  all serif.
- 🟡 Gallery has no swipe or zoom on mobile and no `width`/`height` attributes, so it shifts the layout.
- 🟡 SEO: every product has empty SEO title and description. JSON-LD lacks `sku`, `url`, `aggregateRating` (from real
  reviews only) and `priceValidUntil`. No breadcrumbs.
- 🟡 The delivery tab text is hard-coded (`product-info-tabs.tsx:3`), so it can drift from the shipping policy and
  the checkout settings.
- 🟡 Admin: no SKUs, product type or tags, and the "Dеflamax" homoglyph is in the product title.

### Cart drawer and `/cart` (`app/components/cart/*`)

- 🟠 No free-shipping progress bar ("Остават 43,01 € до безплатна доставка"). The €100 threshold is hard-coded twice
  (`site-header.tsx:98`, `cart-contents.tsx:122`).
- 🟠 Pack discounts won't be visible: the cart shows no compare-at price, savings or discount lines.
- 🟡 No upsell ("Добавете SKIN PROTOCOL"), no trust line (COD, delivery time) and no "continue shopping" link.
- 🟡 The cart shows EUR only, while product pages show EUR and BGN.

### Formula, Mission, Contact (`app/routes/page.tsx`)

- 🔴 All three are empty in Shopify (the live theme hard-codes them in Liquid), so they show a placeholder
  (`page.tsx:50`).
- 🔴 ⚖️ The live formula page has a "Доказани клинични приложения" section (osteoarthritis, inflammatory bowel disease,
  respiratory infections, migraine) and unsourced figures ("с до 60%", "с 58%"). Don't port these as they are.
- 🟠 Contact needs a working form. Shopify's `/contact` form doesn't exist in a headless store, so it needs an action
  that sends email or a Shopify Forms embed. Also add an email address, a map, company details, and booking links
  (SuperDoc and Healee) if the clinic stays part of the site.
- 🟡 `meta description` is an empty string when a page has no SEO description (`page.tsx:33`).

### Blog: `/blogs/новини` (`app/routes/blog.tsx`)

- 🟠 No articles exist, and the route doesn't query them yet. There's no article route (`/blogs/:blog/:article`).
- 🟡 The Cyrillic handle produces `/blogs/%D0%BD%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8` when shared. Consider `/blogs/novini`
  with a redirect.
- 💡 This is the biggest SEO opportunity: articles on inflammation, curcumin, preparing for aesthetic procedures and
  skin health, written by a doctor.

### Terms, policies and legal

- 🔴 No `/policies/*` route (headline finding 3).
- 🟠 Two sets of terms: the `terms-and-conditions` page (custom and specific) and Shopify's `termsOfService` policy
  (the generic Shopify template, machine-translated: "Добре дошли в(ъв) Dr. Stoykov!"). The privacy policy is also
  the generic Shopify template. Policy titles are in English ("Privacy Policy").
- 🟠 The terms page injects its own `<style>` from the merchant HTML. It's 35,926px tall on mobile, with justified
  20px text and no table of contents.
- 🟡 ⚖️ The terms refer to the EU online dispute resolution platform, which was closed on 20 July 2025. Remove that
  reference.
- 🟡 ⚖️ Bulgaria's mandatory EUR/BGN dual pricing ran until 8 August 2026. Confirm with the accountant, then either
  drop BGN or keep it consistently (it's currently missing in the cart).
- 🟡 Admin leftovers: `gdpr` (an app page that won't work headless), `under-construction`, and `cocktails`
  ("Венозни коктейли", with an empty body).

### 404 and error pages (`app/routes/route-boundary.tsx`)

- 🟡 The 404 page has only a heading and a "Към началото" button. Add the three products and contact links.

### Cross-cutting: design system

- 🟠 **Fonts:** Trirong has no Cyrillic glyphs, so all Bulgarian text falls back to the system serif (Times New Roman
  on Windows). Five Latin-only weights are downloaded for a handful of Latin words (`globals.css:6`). Choose a serif
  with Cyrillic support (for example Cormorant Garamond, Lora or PT Serif) and use one sans font consistently.
- 🟠 **Money format:** `€56,99` (`format.ts:6`), `111.46 лв.` with a dot (`format.ts:8`), `100.00€`, and on the live
  site `€ 104.99`. Use `Intl.NumberFormat("bg-BG", { style: "currency", currency })`, which gives `56,99 €` and
  respects `currencyCode`.
- 🟡 Many one-off colours and sizes (`text-[#e0e0e0]`, `text-[10px]`, `tracking-[2px]`…). Move the repeated ones into
  tokens.

### Cross-cutting: SEO

- 🔴 No `sitemap.xml` or `robots.txt` (both 404). Hydrogen has `getSitemapIndex` and `getSitemap`.
- 🟠 No canonical URLs, no `og:`/Twitter tags except on products, and no Organization or WebSite JSON-LD.
- 🟠 Empty SEO fields in Shopify for every product and page.
- 🟡 No `hreflang` (relevant once more languages ship).

### Cross-cutting: performance

- 🟠 Images are fixed-width CDN URLs with no `srcset`, `sizes` or dimensions. The hero is a 2000px PNG on mobile. Use
  Hydrogen's `<Image>`, or `srcset` with `&width=` and modern formats.
- 🟡 Set explicit Storefront API cache strategies (`CacheLong` for pages and policies, `CacheShort` for products).

### Cross-cutting: tracking, privacy and analytics

- 🔴 The cookie banner isn't configured yet (Customer Privacy in the admin), and the GDPR app doesn't carry over.
- 🟠 No GA4, Meta Pixel or TikTok Pixel, even though the brand relies on Instagram and TikTok. Add them through
  Shopify Customer Events or apps so they respect consent.
- 🟡 Verify that nothing reaches `monorail-edge.shopifysvc.com` before consent. Events were seen locally.

### Cross-cutting: accessibility

- 🟡 9–10px text (announcement bar, labels, eyebrows), and gold text on light backgrounds in places.
- 🟡 The mobile reviews carousel has no controls or position indicator, and the gallery has no keyboard or swipe
  affordance.
- ✅ Already good: skip link, landmarks, labelled quantity steppers, and the stories run axe checks in tests.

### Cross-cutting: engineering

- 🔴 Local dev is broken by `.env` (headline finding 8). Either remove `PUBLIC_STORE_DOMAIN` from `.env` or run
  `hydrogen env pull` so it has a private token.
- 🟠 CI deploys on every push to `main` with no lint, typecheck or test gate
  (`.github/workflows/oxygen-deployment-*.yml`).
- 🟠 Deploys go to **My Store 3** (`4947vh-v0`), not to the Dr. Stoykov store. Launch means installing the Hydrogen
  channel in `6kd1ae-88` and moving the pipeline there.
- 🟡 Tokenless access can't read metafields or inventory, so content built on metafields needs a private token
  locally.
- 🟡 No Content-Security-Policy. Hydrogen's `createContentSecurityPolicy` handles it, and `vite.config.ts` is already
  prepared for it.
- ✅ Already good: lint and typecheck pass; legacy theme URLs (`/collections/all/products/…`, `?variant=`) redirect
  correctly; admin URL redirects are honoured.

---

## Part 2: Roadmap

### Phase 0: Quick fixes (this week, about 1–2 days)

- [ ] Fix local dev: drop `PUBLIC_STORE_DOMAIN` from `.env`, or pull a private token. _(Dev · S)_
- [ ] Add a CI job that runs `lint`, `typecheck` and `test` on PRs and before deploying. _(Dev · S)_
- [ ] Rename "Dеflamax" → "Deflamax" (Latin e) in the product title and the menu. _(Content · S)_
- [ ] Make the stars match the rating, or remove the rating until real reviews exist. _(Dev · S)_
- [ ] One money formatter (`Intl`, `bg-BG`), used in the header, cart and prices; the free-shipping threshold defined
      in one place. _(Dev · S)_
- [ ] Hide `Новини` from the nav until there are articles; style the active nav link; fix the logo alt text and add
      dimensions. _(Dev · S)_
- [ ] Skip the empty `meta description` tag; give the home page a descriptive title. _(Dev · S)_
- [ ] Clean up Shopify: delete `under-construction`, `the-spade-formula`, and `gdpr` if the app is gone; align
      `main-menu`. _(Content · S)_

### Phase 1: Launch blockers (before moving drstoykov.net, about 3–4 weeks)

**Legal and trust**

- [ ] `/policies/:handle` route rendering Shopify policies, linked in the footer. _(Dev · S)_
- [ ] Replace the generic privacy policy and ToS with real ones; translate the policy titles; drop the ODR reference.
      _(Content · M)_
- [ ] Footer legal block: Стойковмед ЕООД, ЕИК, ДДС №, registered address, email, link to the КЗП; one confirmed
      address and phone set across footer, contact page and terms. _(Decision → Dev · S)_
- [ ] ⚖️ Compliance pass on all copy: home, formula and product pages. Keep only authorised claims; remove disease
      claims, "доказани клинични приложения" and unsourced percentages. _(Content + legal review · M)_
- [ ] ⚖️ Mandatory supplement info on every product page (composition and amounts, dose, warnings, БАБХ
      notification). _(Content · M, Dev · S)_
- [ ] ⚖️ Reviews: remove "Потвърден клиент" and the 4.8/127 figure, or back them with a real reviews app (see
      Phase 2). _(Decision · S)_
- [ ] ⚖️ Show the 30-day lowest price next to strike-through prices, or remove compare-at prices. _(Dev · S)_
- [ ] Cookie banner turned on and tested; consent link in the footer. _(Content · S, Dev · S)_

**Content parity with the live site**

- [ ] Formula page: rebuild as a designed route (or metaobject-driven sections), with compliant copy. _(Dev · M,
      Content · M)_
- [ ] Our-mission page: founder story, timeline, CTA to products. _(Dev · M)_
- [ ] Contact page: working form (server action → email), phones, hours, email, map, booking links. _(Dev · M)_
- [ ] Deflamax product page: 1/2/3-pack selector (match how the live discount works, probably an automatic discount),
      info tabs, composition, usage, FAQ, reviews. Drive it from product metafields so SKIN PROTOCOL and BURN™ get the
      same template. _(Dev · L, Content · M)_
- [ ] Cart shows pack discounts and savings. _(Dev · S)_

**SEO and launch plumbing**

- [ ] `sitemap.xml`, `robots.txt`, canonical, OG and Twitter tags on every route; Organization and WebSite JSON-LD.
      _(Dev · M)_
- [ ] Fill in SEO title and description and image alt text for all products and pages in the admin. _(Content · S)_
- [ ] Install the Hydrogen channel in the Dr. Stoykov store, link the project, move the deploy workflow, and test
      checkout end to end (card + наложен платеж). _(Dev · M)_
- [ ] Redirect map for every live theme URL (`/pages/gdpr`, `/search`, `/account`, `/blogs/новини/…`); check after
      the domain moves. _(Dev · S)_
- [ ] GA4 and Meta/TikTok pixels through Customer Events, consent-aware. _(Dev · S)_

### Phase 2: Conversion and UX (first month after launch)

- [ ] Mobile header: shrink on scroll, cart icon in the main bar, readable announcement text. _(Dev · M)_
- [ ] Mobile hero: text and CTA above the fold, product image below or behind with a proper scrim. _(Dev · S)_
- [ ] Home: "Продуктова линия" section with all three products and prices, plus "how to take it" and FAQ sections; a
      compact carousel for ingredients on mobile. _(Dev · M, Content · S)_
- [ ] Product page: trust block by the buy buttons, sticky add-to-cart on mobile, cross-sell and bundles, gallery
      swipe and zoom, professional product photos. _(Dev · M, Content · M)_
- [ ] Cart: free-shipping progress bar, one upsell, trust line. _(Dev · S)_
- [ ] Real reviews app with Hydrogen support (Judge.me, Okendo or similar); import existing reviews honestly;
      `aggregateRating` from real data only. _(Decision → Dev · M)_
- [ ] Newsletter signup in the footer (Shopify Email or Klaviyo), with a first-order incentive. _(Dev · S)_
- [ ] Typography: a serif with Cyrillic support and one consistent sans; remove the Latin-only Trirong weights.
      _(Dev · S, design decision)_
- [ ] Image performance: `srcset`, `sizes` and dimensions everywhere; WebP/AVIF; a lighter mobile hero. _(Dev · M)_
- [ ] Better 404 page (products and contact). _(Dev · S)_
- [ ] Catalog: 3-column layout, a benefit line per card, quick add. _(Dev · S)_

### Phase 3: Growth (months 2–3)

- [ ] Blog: index with article cards, article route, Latin handle with a redirect; a monthly content plan written by
      the doctor. _(Dev · M, Content · ongoing)_
- [ ] Languages: EN, DE, NL are enabled in Shopify and the live theme switches between them. Add locale URL prefixes,
      Translate & Adapt content, `hreflang`, and a market-aware currency. _(Decision → Dev · L)_
- [ ] Subscriptions ("абонамент", for example every 30 or 90 days): suits a 3-month course. _(Decision → Dev · M)_
- [ ] Search page (`/search`, which is in the Shopify footer menu) and predictive search. _(Dev · M)_
- [ ] Customer accounts (order history, reorder) through the Customer Account API. _(Dev · M)_
- [ ] Content-Security-Policy with nonces. _(Dev · S)_
- [ ] Nav driven by the Shopify menu, so the client can edit it. _(Dev · S)_

---

## Open questions for the client

1. **Which contact details are correct for the shop?** Sofia (footer) or Pleven (registered office)? Are the 082
   numbers a Ruse clinic? Which email should customers use?
2. ~~**Brand:** is the shop "Dr. Stoykov" or "Stoykovmed"?~~ Decided: STOYKOVMED is the brand and д-р Мартин Стойков
   the founder. See [BRAND.md](./BRAND.md).
3. **Clinic services:** are "УСЛУГИ" and "Венозни коктейли" part of this site, or is it shop-only (with SuperDoc and
   Healee links for appointments)?
4. **Reviews:** where did the 127 reviews and the 4.8 rating come from? Can they be verified or imported?
5. **Product data:** exact composition (mg per capsule), daily dose, warnings and БАБХ notification numbers for all
   three products.
6. **Pack pricing:** how does the live site give the 2- and 3-pack prices (automatic discount, a script, an app)?
7. **Markets:** sell EU-wide from launch, or Bulgaria first? Delivery currently mentions only Econt and Speedy.
8. **Photos:** can we get professional packshots and lifestyle images to replace the WhatsApp photos?
