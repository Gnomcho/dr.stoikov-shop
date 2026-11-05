import { gql } from "@shopify/hydrogen";
import { PageHeading } from "~/components/layout/page-heading";
import { pageTitle } from "~/lib/meta";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/page";

const PAGE_QUERY = gql(`
  query PageContent($handle: String!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    page(handle: $handle) {
      title
      body
      seo {
        title
        description
      }
    }
  }
`);

export async function loader({ context, params }: Route.LoaderArgs) {
  const { data } = await context
    .get(storefrontClientContext)
    .graphql(PAGE_QUERY, { variables: { handle: params.handle } });

  if (!data?.page) throw new Response("Not Found", { status: 404 });
  return { page: data.page };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: pageTitle(data?.page.seo?.title ?? data?.page.title) },
    { name: "description", content: data?.page.seo?.description ?? "" },
  ];
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { title, body } = loaderData.page;
  // Some pages, like the terms, bring their own title in the merchant's HTML.
  const hasOwnHeading = /<h1[\s>]/i.test(body);

  return (
    <div className="px-5 py-15">
      {!hasOwnHeading && <PageHeading title={title} />}
      {body ? (
        // Authored by the merchant in the Shopify admin.
        <div className="rte mx-auto max-w-200" dangerouslySetInnerHTML={{ __html: body }} />
      ) : (
        // The live theme hard-codes these pages in Liquid, so Shopify has no content for them yet.
        <p className="p-12 text-center text-muted-foreground">Съдържанието на тази страница предстои.</p>
      )}
    </div>
  );
}
