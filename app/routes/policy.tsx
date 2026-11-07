import { gql } from "@shopify/hydrogen";
import { PageHeading } from "~/components/layout/page-heading";
import { pageTitle } from "~/lib/meta";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/policy";

const POLICY_QUERY = gql(`
  query ShopPolicies($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    shop {
      privacyPolicy {
        ...PolicyFields
      }
      refundPolicy {
        ...PolicyFields
      }
      shippingPolicy {
        ...PolicyFields
      }
      termsOfService {
        ...PolicyFields
      }
    }
  }

  fragment PolicyFields on ShopPolicy {
    handle
    body
  }
`);

// Shopify returns the policy titles in English, so the site names them. Checkout links to these URLs.
const TITLES: Record<string, string> = {
  "privacy-policy": "Политика за поверителност",
  "refund-policy": "Връщане и отказ",
  "shipping-policy": "Доставка и плащане",
  "terms-of-service": "Общи условия",
};

export async function loader({ context, params }: Route.LoaderArgs) {
  const { data } = await context.get(storefrontClientContext).graphql(POLICY_QUERY);
  const policy = Object.values(data?.shop ?? {}).find((candidate) => candidate?.handle === params.handle);
  const title = TITLES[params.handle];
  if (!policy?.body || !title) throw new Response("Not Found", { status: 404 });
  return { title, body: policy.body };
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: pageTitle(data?.title) }];
}

export default function Policy({ loaderData }: Route.ComponentProps) {
  const { title, body } = loaderData;
  // Most policies open with their own heading.
  const hasOwnHeading = /<h1[\s>]/i.test(body);

  return (
    <div className="px-5 py-15">
      {!hasOwnHeading && <PageHeading title={title} />}
      {/* Authored by the merchant in the Shopify admin. */}
      <div className="rte mx-auto max-w-200" dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
