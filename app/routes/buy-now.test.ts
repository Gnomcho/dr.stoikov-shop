import { describe, expect, it, vi } from "vitest";
import { storefrontClientContext } from "~/lib/storefront";
import { action } from "./buy-now";

const VARIANT_ID = "gid://shopify/ProductVariant/57671151092043";
const CHECKOUT_URL = "https://store.example/cart/c/abc?key=1";

function callAction(
  fields: Record<string, string>,
  graphql = vi.fn<() => Promise<unknown>>(async () => ({
    data: { cartCreate: { cart: { checkoutUrl: CHECKOUT_URL }, userErrors: [] } },
  })),
  headers?: Record<string, string>,
) {
  const request = new Request("https://shop.example/buy-now", {
    method: "POST",
    body: new URLSearchParams(fields),
    headers,
  });
  const context = {
    get: (key: unknown) => (key === storefrontClientContext ? { graphql } : undefined),
  };
  const args = { request, context, params: {} } as unknown as Parameters<typeof action>[0];
  return { result: action(args), graphql };
}

describe("buy-now action", () => {
  it("creates a cart with just this item and redirects to its checkout", async () => {
    const { result, graphql } = callAction({ merchandiseId: VARIANT_ID, quantity: "2" });

    const response = await result;
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe(CHECKOUT_URL);
    expect(graphql).toHaveBeenCalledWith(expect.anything(), {
      variables: { lines: [{ merchandiseId: VARIANT_ID, quantity: 2 }] },
    });
  });

  it("never forces Shop Pay, so cash on delivery stays available", async () => {
    const { result } = callAction({ merchandiseId: VARIANT_ID, quantity: "1" });
    expect((await result).headers.get("location")).not.toContain("payment=");
  });

  it.each([
    [{ merchandiseId: "gid://shopify/Product/1", quantity: "1" }],
    [{ merchandiseId: VARIANT_ID, quantity: "0" }],
    [{ merchandiseId: VARIANT_ID, quantity: "1.5" }],
    [{ merchandiseId: VARIANT_ID }],
    [{}],
  ])("rejects invalid input %j", async (fields) => {
    const { result, graphql } = callAction(fields);
    await expect(result).rejects.toMatchObject({ status: 400 });
    expect(graphql).not.toHaveBeenCalled();
  });

  it("returns to the product page when Shopify refuses the cart", async () => {
    const refused = vi.fn<() => Promise<unknown>>(async () => ({
      data: { cartCreate: { cart: null, userErrors: [{ message: "Sold out" }] } },
    }));
    const { result } = callAction({ merchandiseId: VARIANT_ID, quantity: "1" }, refused, {
      referer: "https://shop.example/products/burn",
    });
    expect((await result).headers.get("location")).toBe("https://shop.example/products/burn");
  });
});
