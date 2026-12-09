import { describe, expect, it } from "vitest";
import { priceFor, yearlySavings, money } from "../src/pricing.js";

describe("priceFor", () => {
  it("returns the monthly price unchanged for monthly billing", () => {
    expect(priceFor(17.99, "monthly")).toBe(17.99);
  });

  it("charges 12 months minus 20% for yearly billing, rounded to cents", () => {
    expect(priceFor(17.99, "yearly")).toBe(172.7);
    expect(priceFor(37.99, "yearly")).toBe(364.7);
    expect(priceFor(57.99, "yearly")).toBe(556.7);
  });
});

describe("yearlySavings", () => {
  it("is the difference between 12 monthly payments and the yearly price", () => {
    expect(yearlySavings(17.99)).toBe(43.18);
    expect(yearlySavings(57.99)).toBe(139.18);
  });
});

describe("money", () => {
  it("formats prices as US dollars", () => {
    expect(money.format(172.7)).toBe("$172.70");
  });
});
