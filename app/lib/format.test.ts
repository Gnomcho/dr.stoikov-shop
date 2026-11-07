import { describe, expect, it } from "vitest";
import { formatBgn, formatMoney, isOnSale } from "./format";

describe("formatMoney", () => {
  it("formats amounts as euros with a decimal comma and the sign after a no-break space", () => {
    expect(formatMoney({ amount: "56.99" })).toBe("56,99\u00a0€");
    expect(formatMoney({ amount: "30.0" })).toBe("30,00\u00a0€");
    expect(formatMoney({ amount: "0.0" })).toBe("0,00\u00a0€");
  });
});

describe("formatBgn", () => {
  it.each([
    ["56.99", "111,46\u00a0лв."],
    ["49.99", "97,77\u00a0лв."],
    ["34.99", "68,43\u00a0лв."],
    ["29.99", "58,66\u00a0лв."],
  ])("converts %s to the amount the live store shows", (amount, expected) => {
    expect(formatBgn({ amount })).toBe(expected);
  });
});

describe("isOnSale", () => {
  const price = { amount: "29.99" };

  it("needs a compare-at price above the price", () => {
    expect(isOnSale(price, { amount: "49.99" })).toBe(true);
    expect(isOnSale(price, { amount: "29.99" })).toBe(false);
  });

  it("treats a missing or zero compare-at price as not on sale", () => {
    expect(isOnSale(price, null)).toBe(false);
    expect(isOnSale(price, undefined)).toBe(false);
    expect(isOnSale(price, { amount: "0.0" })).toBe(false);
  });
});
