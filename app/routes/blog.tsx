import { redirect } from "react-router";

/** Shopify's blog URLs, such as /blogs/новини, now lead to the site's own blog. */
export function loader() {
  return redirect("/blog", 301);
}
