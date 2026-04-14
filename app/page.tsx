"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

import { PLANS, PlanKey } from "../app/plans/plans";

interface PlanConfig {
  label: string;
  badge: string;
  badgeColor: string;
  amount: string;
  features: string[];
}

interface FormState {
  brandName: string;
  selectedPlan: PlanKey | "";
  planAmount: string;
  date: string;
  marketingCharges: string;
  utilityCharges: string;
  servicesCharges: string;
  finalAmount: string;
}

interface PreviewState {
  form: FormState;
  scope: string[];
}

// ─── Plan Definitions ─────────────────────────────────────────────────────────

// ─── Shared Styles ────────────────────────────────────────────────────────────

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D2E]/30 focus:border-[#0B3D2E] transition-all duration-150";

const labelClass = "text-xs font-medium text-gray-500 uppercase tracking-wide";

// ─── Initial State ────────────────────────────────────────────────────────────

const initialForm: FormState = {
  brandName: "",
  selectedPlan: "",
  planAmount: "",
  date: "",
  marketingCharges: "",
  utilityCharges: "",
  servicesCharges: "",
  finalAmount: "",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProposalBuilder() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [scope, setScope] = useState<string[]>(["", "", "", "", ""]);
  const [preview, setPreview] = useState<PreviewState | null>(null);

  const selectedPlanConfig = form.selectedPlan ? PLANS[form.selectedPlan] : null;

  const handlePlanSelect = (planKey: PlanKey | "") => {
    if (!planKey) {
      setForm((prev) => ({ ...prev, selectedPlan: "", planAmount: "" }));
      setScope(["", "", "", "", ""]);
      return;
    }
    const plan = PLANS[planKey];
    const paddedFeatures = [
      ...plan.features,
      ...Array(Math.max(0, 5 - plan.features.length)).fill(""),
    ];
    setForm((prev) => ({ ...prev, selectedPlan: planKey, planAmount: plan.amount }));
    setScope(paddedFeatures);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleScopeChange = (index: number, value: string) => {
    setScope((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const addScopePoint = () => {
    if (scope.length < 15) setScope((prev) => [...prev, ""]);
  };

  const removeScopePoint = (index: number) => {
    if (scope.length > 5) setScope((prev) => prev.filter((_, i) => i !== index));
  };

  const generatePreview = () => {
    setPreview({ form, scope });
  };

  const detailFields: { name: keyof FormState; label: string; type?: string }[] = [
    { name: "planAmount", label: "Plan Amount", type: "text" },
    { name: "date", label: "Date", type: "date" },
    { name: "marketingCharges", label: "Marketing Charges", type: "text" },
    { name: "utilityCharges", label: "Utility Charges", type: "text" },
    { name: "servicesCharges", label: "Services Charges", type: "text" },
    { name: "finalAmount", label: "Final Amount", type: "text" },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9fbfa" }}>
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">

        {/* ── Header ── */}
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: "#0B3D2E" }}>
            Proposal Builder
          </h1>
          <p className="text-sm text-gray-500">
            Create clean, structured client proposals instantly
          </p>
        </div>

        {/* ── Proposal Details Card ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
          <div className="space-y-0.5">
            <h2 className="text-base font-semibold" style={{ color: "#0B3D2E" }}>
              Proposal Details
            </h2>
            <p className="text-xs text-gray-400">Fill in the core fields for your proposal</p>
          </div>

          {/* Row 1: Brand + Plan selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className={labelClass}>Brand Name</label>
              <input
                type="text"
                name="brandName"
                value={form.brandName}
                onChange={handleChange}
                placeholder="e.g. Acme Corp"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Select Plan</label>
              <div className="relative">
                <select
                  value={form.selectedPlan}
                  onChange={(e) => handlePlanSelect(e.target.value as PlanKey | "")}
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0B3D2E]/30 focus:border-[#0B3D2E] transition-all duration-150 cursor-pointer"
                >
                  <option value="">— Choose a plan —</option>
                  <option value="starter">Starter</option>
                  <option value="growth">Growth</option>
                  <option value="enterprise">Enterprise</option>
                </select>
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Plan hint strip */}
          {selectedPlanConfig && (
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-gray-200 px-4 py-3">
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold ${selectedPlanConfig.badgeColor}`}
              >
                {selectedPlanConfig.badge}
              </span>
              <span className="text-xs text-gray-400">
                Default features loaded into scope — customise freely before generating.
              </span>
            </div>
          )}

          {/* Row 2: charges + date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {detailFields.map(({ name, label, type }) => (
              <div key={name} className="space-y-1.5">
                <label className={labelClass}>{label}</label>
                <input
                  type={type ?? "text"}
                  name={name}
                  value={form[name] as string}
                  onChange={handleChange}
                  placeholder={label}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── Scope of Work Card ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-0.5">
              <h2 className="text-base font-semibold" style={{ color: "#0B3D2E" }}>
                Scope of Work
              </h2>
              <p className="text-xs text-gray-400">
                {selectedPlanConfig
                  ? `Pre-filled with ${selectedPlanConfig.label} plan defaults — edit as needed`
                  : "Add between 5 and 15 deliverable points"}
              </p>
            </div>
            <button
              onClick={addScopePoint}
              disabled={scope.length >= 15}
              className="flex-shrink-0 flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
            >
              <span className="text-base leading-none" style={{ color: "#0B3D2E" }}>+</span>
              Add
            </button>
          </div>

          <div className="space-y-2.5">
            {scope.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 text-center text-xs font-semibold text-gray-400">
                  {index + 1}
                </span>
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleScopeChange(index, e.target.value)}
                  placeholder={`Scope item ${index + 1}`}
                  className={`${inputClass} flex-1`}
                />
                <button
                  onClick={() => removeScopePoint(index)}
                  disabled={scope.length <= 5}
                  aria-label="Remove item"
                  className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150 text-sm"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 pt-1">
            {scope.length}/15 items &nbsp;·&nbsp; Minimum 5 required
          </p>
        </div>

        {/* ── Action Bar ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <button
            onClick={generatePreview}
            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 active:scale-95 transition-all duration-150"
            style={{ backgroundColor: "#0B3D2E" }}
          >
            Generate Preview
          </button>

          <div className="flex items-center gap-2">
            {(["PDF", "DOC", "Push"] as const).map((label) => (
              <button
                key={label}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:border-gray-300 hover:bg-gray-50 active:scale-95 transition-all duration-150"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Preview Section ── */}
        {preview && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
            <div className="space-y-0.5">
              <h2 className="text-base font-semibold" style={{ color: "#0B3D2E" }}>
                Proposal Preview
              </h2>
              <p className="text-xs text-gray-400">Live preview of your generated proposal</p>
            </div>

            <div className="space-y-5">
              {/* Brand + Plan badge */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-4 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-bold" style={{ color: "#0B3D2E" }}>
                  {preview.form.brandName || "—"}
                </h3>
                {preview.form.selectedPlan && (
                  <span
                    className={`inline-flex items-center self-start rounded-lg border px-2.5 py-1 text-xs font-semibold ${PLANS[preview.form.selectedPlan].badgeColor}`}
                  >
                    {PLANS[preview.form.selectedPlan].label} Plan
                  </span>
                )}
              </div>

              {/* Charges Grid */}
              {(preview.form.planAmount ||
                preview.form.marketingCharges ||
                preview.form.utilityCharges ||
                preview.form.servicesCharges) && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Plan Amount", value: preview.form.planAmount },
                    { label: "Marketing", value: preview.form.marketingCharges },
                    { label: "Utility", value: preview.form.utilityCharges },
                    { label: "Services", value: preview.form.servicesCharges },
                  ]
                    .filter((c) => c.value)
                    .map(({ label, value }) => (
                      <div
                        key={label}
                        className="rounded-xl p-3 space-y-0.5"
                        style={{ backgroundColor: "#f9fbfa" }}
                      >
                        <p className="text-xs text-gray-400">{label}</p>
                        <p className="text-sm font-semibold" style={{ color: "#0B3D2E" }}>
                          ₹{value}
                        </p>
                      </div>
                    ))}
                </div>
              )}

              {preview.form.finalAmount && (
                <div className="flex items-center justify-between rounded-xl px-4 py-3 border border-dashed border-gray-200">
                  <span className="text-sm text-gray-500 font-medium">Final Amount</span>
                  <span className="text-base font-bold" style={{ color: "#0B3D2E" }}>
                    ₹{preview.form.finalAmount}
                  </span>
                </div>
              )}

              {/* Scope List */}
              {preview.scope.some((s) => s.trim()) && (
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                    Scope of Work
                  </h4>
                  <ul className="space-y-2">
                    {preview.scope
                      .filter((s) => s.trim())
                      .map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                          <span
                            className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold text-white"
                            style={{ backgroundColor: "#0B3D2E" }}
                          >
                            {idx + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              {preview.form.date && (
                <p className="text-xs text-gray-400 pt-2 border-t border-gray-100">
                  Prepared on{" "}
                  <span className="text-gray-600 font-medium">
                    {new Date(preview.form.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        <div className="pb-8" />
      </div>
    </div>
  );
}