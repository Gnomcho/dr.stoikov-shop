# Dr. Stoykov storefront

A headless Shopify storefront for [drstoykov.net](https://drstoykov.net), built on
[Hydrogen](https://github.com/Shopify/hydrogen) and deployed to Shopify Oxygen. Stack: pnpm, Vite,
React, React Router (framework mode, server-rendered), shadcn/ui (Base UI), Tailwind, Storybook and
Vitest.

The live site keeps running on its current theme until this is deployed and the domain is moved.

## Commands

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm dev`       | Runs the site locally. Reads the real store, no setup needed.         |
| `pnpm storybook` | Component and page explorer on port 6006.                             |
| `pnpm test`      | Unit tests and every story, in headless Chromium.                     |
| `pnpm typecheck` | Types, route types, and every GraphQL query against Shopify's schema. |
| `pnpm lint`      | ESLint. `pnpm lint:fix` applies the automatic fixes.                  |
| `pnpm format`    | Prettier. `pnpm format:check` only reports.                           |
| `pnpm build`     | Production build into `dist/`.                                        |
| `pnpm preview`   | Builds, then serves it under the Oxygen runtime.                      |
| `pnpm deploy`    | Deploys to Oxygen (see Going live).                                   |

First-time setup: `pnpm install`, then `pnpm exec playwright install chromium` for the tests.

## How it works

- **Routes** are listed in `app/routes.ts`. Each route's `loader` runs on the server and queries the
  Storefront API, so pages arrive as finished HTML with correct status codes and SEO tags.
- **`app/root.tsx`** creates the Storefront client per request. Its middleware lets Hydrogen answer
  its own routes first: the cart API, `/checkout`, and the like.
- **Data access** is tokenless when no token is set (local dev). On Oxygen a linked storefront
  injects a private token. See `.env.example`.
- **The cart** is Hydrogen's: `useCart`, `useCartForm` and `useProductForm`. It works without
  JavaScript too, through native form posts.
- **"Купи сега"** posts to `app/routes/buy-now.ts` rather than using a `/cart/{id}:{qty}` link,
  because Hydrogen redirects those with `payment=shop_pay`, skipping cash on delivery.

## Testing

- `*.test.ts` files run in Node: plain logic and server code like the buy-now action.
- Every `*.stories.tsx` is also a test: `pnpm test` renders it in Chromium, fails on accessibility
  violations, and runs its `play` function. `app/routes/pages.stories.tsx` renders the real route
  components with fixtures captured from the Storefront API.

Cart changes go through Shopify's runtime script, which only loads in the full app, so stories only
cover how the cart looks. To try the cart flow without touching the real store's data, put
`PUBLIC_STORE_DOMAIN=mock.shop` in `.env` and use `pnpm dev`.

`pnpm dev` can log a `__manifest` 500 or "hanging Promise" warning on the first requests after
starting. It comes from MiniOxygen's dev module loader and doesn't occur in `pnpm preview`.

## Linting and formatting

Prettier formats everything (120 columns) and sorts Tailwind classes. ESLint covers the rest:

- **Tailwind:** `enforce-canonical-classes` gives the same warning as the editor's "can be written as" hint,
  such as `max-w-[400px]` → `max-w-100`, and `lint:fix` applies it. Unknown and conflicting classes are errors.
  Arbitrary `rounded-[…]` values are exempt: Tailwind assumes `--radius` is 4px, but `globals.css` sets it to 0, so
  its suggestions there would change how things look.
- **Imports:** sorted alphabetically (packages, then `~/`, then relative), and duplicates merged.
- **React:** the Rules of Hooks and the React Compiler checks (purity, refs, setState in effects, and so on). The
  compiler itself isn't enabled in the build.

## Styling

Colours live in `app/styles/globals.css` as shadcn tokens. Pages are light by default; adding
`class="dark"` to a section switches the tokens inside it to the black and gold palette, and
`class="ivory"` to the ivory one the home page alternates with. Use `text-brand` for gold text: it
picks the shade that passes contrast on the current background.

Fonts are self-hosted subsets in `app/assets/fonts/` (Cormorant Garamond for headings, Sofia Sans for
everything else, both with Bulgarian letterforms), preloaded from `app/root.tsx`.

## Images

Product facts shown across the site (ingredients, doses, intake, claims, cautions) live in
`app/lib/protocols.ts`.

Local images go through `vite/optimized-images.ts`. Importing one with `?optimized` encodes it with sharp
as AVIF, WebP and a PNG or JPEG fallback at several widths, and returns a `<picture>` component:

```tsx
import Jar, { image } from "@assets/images/jars/burn.png?optimized";

<Jar alt="BURN" sizes="150px" className="h-60 w-auto" />;
```

Pick the widths with `?widths=240;480&optimized` (keep `optimized` last). `image` holds the same data, for
example for `preloadImage()` in a route's `links`. Encoded files are cached in
`node_modules/.cache/optimized-images`, so only new or changed images are encoded.

## Versions

Dependencies follow Shopify's `react-router` template for Hydrogen 2026.10. Note that
`@shopify/hydrogen` 2026.4 and earlier is the previous, framework-style generation, whose docs and
skeleton template look different.

React Router is pinned to 7.15.1, the template's version. Version 8 was tried: it builds and runs in
`pnpm dev`, but the production build doesn't start under the Oxygen runtime and doesn't emit
`oxygen.json`. Retry once Shopify's template moves to it.

## Not built yet

- Page content: `/pages/formula`, `/pages/our-mission` and `/pages/contact` have empty bodies in
  Shopify because the live theme hard-codes them, so they show a placeholder for now.
- Blog posts: the blog page is an empty state.
- Language switching (BG, EN, NL, DE). Copy is hard-coded Bulgarian in the components.
- Pack selectors and the long landing content on the Deflamax product page.
- `sitemap.xml` and `robots.txt`.

## Going live

Every push to `main` builds and deploys automatically to the `Dr. Stoykov Preview` Hydrogen
storefront in My Store 3 (`4947vh-v0.myshopify.com`). Follow the `Deploy Dr. Stoykov Preview`
workflow in GitHub Actions. To retry a deployment manually, run that workflow with `main` selected.

Every other branch deploys to that storefront's Preview environment, so changes can be reviewed before
they're merged. The run's summary in GitHub Actions shows the deployment URL, and so does the storefront's
Deployments list in the Shopify admin (Sales channels > Hydrogen). Deployments are private: open them
while signed in to the Shopify admin, or share one from the admin.

Moving the live domain is a separate launch step after these prerequisites:

1. Install the Hydrogen sales channel in the target Shopify admin, then link this project:
   `pnpm exec shopify hydrogen link`, followed by `pnpm exec shopify hydrogen env pull`.
   For the current preview, select `Dr. Stoykov Preview` in My Store 3.
2. Check the URL from the successful GitHub Actions deployment. For a manual local deployment,
   run `pnpm deploy` and check the preview URL Oxygen gives you.
3. Turn on the cookie banner under Customer Privacy in the admin. The current GDPR and booking apps
   are theme extensions and don't carry over to a headless storefront.
4. Build the missing pages above, then move the domain to the Hydrogen storefront.
