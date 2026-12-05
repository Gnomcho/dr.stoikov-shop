import { redirect } from "react-router";
import { paths } from "~/lib/paths";
import type { Route } from "./+types/blog-article-redirect";

/** Shopify's article URLs, such as /blogs/новини/<handle>, which the admin's „View“ button opens, lead to /blog/<handle>. */
export function loader({ params }: Route.LoaderArgs) {
  return redirect(paths.article(params.article), 301);
}
