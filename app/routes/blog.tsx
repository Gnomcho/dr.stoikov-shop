import { gql } from "@shopify/hydrogen";
import { PageHeading } from "~/components/layout/page-heading";
import { pageTitle } from "~/lib/meta";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/blog";

const BLOG_QUERY = gql(`
  query BlogPage($handle: String!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    blog(handle: $handle) {
      title
    }
  }
`);

export async function loader({ context, params }: Route.LoaderArgs) {
  const { data } = await context
    .get(storefrontClientContext)
    .graphql(BLOG_QUERY, { variables: { handle: params.handle } });

  if (!data?.blog) throw new Response("Not Found", { status: 404 });
  return { title: data.blog.title };
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: pageTitle(data?.title) }];
}

export default function Blog({ loaderData }: Route.ComponentProps) {
  return (
    <div className="px-5 py-15">
      <PageHeading title={loaderData.title} />
      <p className="p-12 text-center text-muted-foreground">Все още няма публикации.</p>
    </div>
  );
}
