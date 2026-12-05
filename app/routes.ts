import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  // A layout route so errors and 404s render inside the header and footer.
  layout("routes/route-boundary.tsx", [
    index("routes/home.tsx"),
    route("collections", "routes/collections.tsx"),
    route("collections/:handle", "routes/collection.tsx"),
    route("products/:handle", "routes/product.tsx"),
    route("pregled", "routes/pregled.tsx"),
    route("nauka", "routes/nauka.tsx"),
    // Short links for clips, one per pillar (official transliteration).
    ...["tyalo", "kozha", "dalgoletie"].map((anchor) =>
      route(anchor, "routes/pillar-redirect.tsx", { id: `pillar-${anchor}` }),
    ),
    route("blog", "routes/blog-index.tsx"),
    route("blog/kak-pishem", "routes/blog-editorial.tsx"),
    route("blog/:slug", "routes/blog-article.tsx"),
    route("blogs/:handle", "routes/blog.tsx"),
    route("blogs/:handle/:article", "routes/blog-article-redirect.tsx"),
    route("pages/:handle", "routes/page.tsx"),
    route("policies/:handle", "routes/policy.tsx"),
    route("cart", "routes/cart.tsx"),
    route("*", "routes/catchall.tsx"),
  ]),
  route("buy-now", "routes/buy-now.ts"),
  route("sitemap.xml", "routes/sitemap.ts"),
  route("robots.txt", "routes/robots.ts"),
] satisfies RouteConfig;
