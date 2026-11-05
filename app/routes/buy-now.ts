import { gql } from "@shopify/hydrogen";
import { redirect } from "react-router";
import { paths } from "~/lib/paths";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/buy-now";

const BUY_NOW_MUTATION = gql(`
  mutation BuyNow($lines: [CartLineInput!]!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    cartCreate(input: { lines: $lines }) {
      cart {
        checkoutUrl
      }
      userErrors {
        message
      }
    }
  }
`);

/**
 * "Купи сега": a separate one-item cart, so the customer's existing cart is left alone.
 *
 * Not a /cart/{id}:{qty} permalink: Hydrogen redirects those with payment=shop_pay, which
 * would send customers past the regular checkout and its cash-on-delivery option.
 */
export async function action({ context, request }: Route.ActionArgs) {
  const form = await request.formData();
  const merchandiseId = String(form.get("merchandiseId"));
  const quantity = Number(form.get("quantity"));

  if (!merchandiseId.startsWith("gid://shopify/ProductVariant/") || !Number.isInteger(quantity) || quantity < 1) {
    throw new Response("Invalid item", { status: 400 });
  }

  const { data } = await context
    .get(storefrontClientContext)
    .graphql(BUY_NOW_MUTATION, { variables: { lines: [{ merchandiseId, quantity }] } });

  const checkoutUrl = data?.cartCreate?.cart?.checkoutUrl;
  if (checkoutUrl) return redirect(checkoutUrl, 303);

  // E.g. it sold out since the page loaded: go back, where the reload shows the current stock.
  return redirect(request.headers.get("referer") ?? paths.catalog, 303);
}
