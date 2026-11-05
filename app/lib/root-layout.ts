import { gql, type StorefrontClient } from "@shopify/hydrogen";

const ROOT_LAYOUT_QUERY = gql(`
  query RootLayout($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    shop {
      id
    }
    localization {
      country {
        currency {
          isoCode
        }
      }
    }
  }
`);

export async function loadRootLayout(storefrontClient: Pick<StorefrontClient, "graphql">) {
  const { data, errors } = await storefrontClient.graphql(ROOT_LAYOUT_QUERY);

  if (errors) {
    console.error(`Root layout query failed: ${errors.map(({ message }) => message).join("\n")}`);
  }
  if (!data) throw new Error("Root layout data is unavailable.");

  return {
    shopId: data.shop.id,
    // Browse events carry no price, so Shopify's analytics reads the currency from here.
    currency: data.localization.country.currency.isoCode,
  };
}
