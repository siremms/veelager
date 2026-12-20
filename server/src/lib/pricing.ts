export type PaymentPlan = "MONTHLY" | "QUARTERLY" | "SEMI_ANNUAL" | "ANNUAL";

export const PLAN_MULTIPLIER: Record<PaymentPlan, number> = {
  MONTHLY: 1.20,      // 20% more than annual (divided by 12 months) — higher total
  QUARTERLY: 1.12,    // 12% more than annual (per quarter)
  SEMI_ANNUAL: 1.06,  // 6% more than annual (per 6 months)
  ANNUAL: 1.00,       // base — no premium
};

export const PLAN_LABEL: Record<PaymentPlan, string> = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  SEMI_ANNUAL: "Every 6 months",
  ANNUAL: "Annually",
};

export const PLAN_INSTALLMENTS: Record<PaymentPlan, number> = {
  MONTHLY: 12,
  QUARTERLY: 4,
  SEMI_ANNUAL: 2,
  ANNUAL: 1,
};

/**
 * Calculate how much each installment costs for a given plan.
 * Total = annualRent * multiplier; per-installment = total / installments
 */
export function calcPlanPricing(annualRent: number, plan: PaymentPlan) {
  const multiplier = PLAN_MULTIPLIER[plan];
  const installments = PLAN_INSTALLMENTS[plan];
  const totalForYear = Math.round(annualRent * multiplier);
  const perInstallment = Math.round(totalForYear / installments);
  return {
    plan,
    label: PLAN_LABEL[plan],
    installments,
    totalForYear,
    perInstallment,
    premiumVsAnnual: totalForYear - annualRent,
  };
}

export function allPlansPricing(annualRent: number) {
  return (Object.keys(PLAN_MULTIPLIER) as PaymentPlan[]).map((p) =>
    calcPlanPricing(annualRent, p)
  );
}