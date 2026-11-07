import { describe, expect, it } from "vitest";
import { pageTitle } from "./meta";
import { getBuyerIp, getStoreDomain, resolveShopIdentity, storefrontConfig } from "./shop";

describe("getStoreDomain", () => {
  it("defaults to the Dr. Stoykov store", () => {
    expect(getStoreDomain({})).toBe(storefrontConfig.storeDomain);
    expect(getStoreDomain({ PUBLIC_STORE_DOMAIN: "" })).toBe(storefrontConfig.storeDomain);
  });

  it("can be pointed elsewhere, e.g. at mock.shop", () => {
    expect(getStoreDomain({ PUBLIC_STORE_DOMAIN: "mock.shop" })).toBe("mock.shop");
  });
});

describe("resolveShopIdentity", () => {
  it("only loads Shopify Analytics for a linked storefront", () => {
    expect(resolveShopIdentity({}, "gid").shopifyAnalytics).toBe(false);
    expect(resolveShopIdentity({}, "gid").analyticsShop.channel).toBe("headless");

    const linked = resolveShopIdentity({ PUBLIC_STOREFRONT_ID: "123" }, "gid");
    expect(linked.shopifyAnalytics).toBe(true);
    expect(linked.analyticsShop).toEqual({ shopId: "gid", channel: "hydrogen", storefrontId: "123" });
  });
});

describe("getBuyerIp", () => {
  it("prefers the Oxygen header and takes the first forwarded address", () => {
    const headers = new Headers({
      "oxygen-buyer-ip": "1.1.1.1",
      "x-forwarded-for": "2.2.2.2",
    });
    expect(getBuyerIp(headers)).toBe("1.1.1.1");
    expect(getBuyerIp(new Headers({ "x-forwarded-for": "2.2.2.2, 3.3.3.3" }))).toBe("2.2.2.2");
  });
});

describe("pageTitle", () => {
  it("appends the shop name unless the title already has it", () => {
    expect(pageTitle()).toBe("STOYKOVMED");
    expect(pageTitle("Продукти")).toBe("Продукти – STOYKOVMED");
    expect(pageTitle("STOYKOVMED · Хранителни добавки")).toBe("STOYKOVMED · Хранителни добавки");
  });
});
