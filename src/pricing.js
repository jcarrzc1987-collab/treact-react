import { YEARLY_DISCOUNT } from "./data.js";

// Pure pricing helpers: no React here, so they are easy to test.

export const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const toCents = (amount) => Math.round(amount * 100) / 100;

// Price shown on a card for the chosen billing period.
export function priceFor(monthly, billing) {
  if (billing === "monthly") return monthly;
  return toCents(monthly * 12 * (1 - YEARLY_DISCOUNT));
}

// How much a year of yearly billing saves compared with paying monthly.
export function yearlySavings(monthly) {
  return toCents(monthly * 12 - priceFor(monthly, "yearly"));
}
