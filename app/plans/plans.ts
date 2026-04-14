// lib/config/plans.ts

export type PlanKey = "starter" | "growth" | "enterprise";

export interface PlanConfig {
  label: string;
  badge: string;
  badgeColor: string;
  amount: string;
  features: string[];
}

export const PLANS: Record<PlanKey, PlanConfig> = {
  starter: {
    label: "Starter",
    badge: "Starter",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-100",
    amount: "4,999",
    features: [
      "Up to 3 social media platforms managed",
      "8 custom creatives per month",
      "Monthly performance report",
      "Basic SEO audit & on-page fixes",
      "Email support (48 hr SLA)",
    ],
  },
  growth: {
    label: "Growth",
    badge: "Growth",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amount: "12,999",
    features: [
      "Up to 6 social media platforms managed",
      "20 custom creatives per month",
      "Bi-weekly performance reports with insights",
      "Full SEO audit, on-page & link building",
      "Google & Meta Ads management (up to ₹50k spend)",
      "Dedicated account manager",
      "Priority email + chat support (24 hr SLA)",
    ],
  },
  enterprise: {
    label: "Enterprise",
    badge: "Enterprise",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-100",
    amount: "29,999",
    features: [
      "Unlimited social media platforms managed",
      "40+ custom creatives per month",
      "Weekly performance reports with strategy calls",
      "Advanced SEO, technical audits & competitor analysis",
      "Google, Meta & LinkedIn Ads (unlimited spend management)",
      "Influencer outreach & partnership management",
      "Custom landing page design & A/B testing",
      "Dedicated team: strategist, designer & copywriter",
      "24/7 priority support with 4 hr SLA",
    ],
  },
};