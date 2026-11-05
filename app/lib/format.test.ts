import { describe, expect, it } from "vitest";
import { formatBgn, formatMoney, isOnSale } from "./format";

describe("formatMoney", () => {
  it("formats amounts as euros with a decimal comma", () => {
    expect(formatMoney({ amount: "56.99" })).toBe("€56,99");
    expect(formatMoney({ amount: "30.0" })).toBe("€30,00");
    expect(formatMoney({ amount: "0.0" })).toBe("€0,00");
  });
});

describe("formatBgn", () => {
  it.each([
    ["56.99", "111.46 лв."],
    ["49.99", "97.77 лв."],
    ["34.99", "68.43 лв."],
    ["29.99", "58.66 лв."],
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
