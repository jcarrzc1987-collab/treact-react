import { useState } from "react";
import { plans, YEARLY_DISCOUNT } from "../data.js";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Price shown on a card for the chosen billing period.
export function priceFor(monthly, billing) {
  if (billing === "monthly") return monthly;
  return Math.round(monthly * 12 * (1 - YEARLY_DISCOUNT) * 100) / 100;
}

function PlanCard({ plan, billing }) {
  const price = priceFor(plan.monthly, billing);
  const saved = Math.round((plan.monthly * 12 - price) * 100) / 100;

  return (
    <div className={`plan ${plan.accent}`}>
      <div className="plan-head">
        <div className="plan-name">{plan.name}</div>
        <div className="plan-price">{money.format(price)}</div>
        <div className="plan-period">{billing === "monthly" ? "Monthly" : "Yearly"}</div>
        <div className="plan-note">
          {billing === "yearly" ? `You save ${money.format(saved)} a year` : ""}
        </div>
      </div>
      <div className="plan-body">
        <h4>{plan.audience}</h4>
        <ul>
          {plan.perks.map((perk) => (
            <li key={perk}>{perk}</li>
          ))}
        </ul>
      </div>
      <div className="plan-foot">
        <button className="plan-btn" type="button">BUY NOW</button>
      </div>
    </div>
  );
}

export default function Pricing() {
  const [billing, setBilling] = useState("monthly");

  return (
    <section id="pricing">
      <div className="wrap center">
        <p className="eyebrow">Pricing</p>
        <h2>
          Reasonable &amp; Flexible <span className="hl">Plans.</span>
        </h2>
        <p className="lead">
          Pick the plan that fits your team today. Upgrade, downgrade or cancel anytime, with no
          long-term contracts.
        </p>
        <div className="billing" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>
            Monthly
          </button>
          <button type="button" aria-pressed={billing === "yearly"} onClick={() => setBilling("yearly")}>
            Yearly<span className="save">Save {YEARLY_DISCOUNT * 100}%</span>
          </button>
        </div>
        <div className="plans">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} billing={billing} />
          ))}
        </div>
      </div>
    </section>
  );
}
