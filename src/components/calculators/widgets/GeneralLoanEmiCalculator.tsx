"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { EmiResultView } from "@/components/calculators/widgets/EmiResultView";
import { calculateLoanEmi } from "@/lib/calculators/emi";
import { formatINRCompact } from "@/lib/calculators/formatters";

const DEFAULT_STATE = {
  principal: "500000",
  annualRatePercent: "11.5",
  tenureValue: "3",
};

export function GeneralLoanEmiCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_STATE);
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");

  const updateField = (field: keyof typeof DEFAULT_STATE, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof DEFAULT_STATE, string>> = {};

    const principal = Number(inputs.principal);
    if (inputs.principal.trim() === "" || !Number.isFinite(principal)) {
      errors.principal = "Enter a valid loan amount.";
    } else if (principal < 5_000 || principal > 50_00_00_000) {
      errors.principal = "Loan amount must be between ₹5,000 and ₹50 Crore.";
    }

    const annualRatePercent = Number(inputs.annualRatePercent);
    if (inputs.annualRatePercent.trim() === "" || !Number.isFinite(annualRatePercent)) {
      errors.annualRatePercent = "Enter a valid interest rate.";
    } else if (annualRatePercent < 0 || annualRatePercent > 45) {
      errors.annualRatePercent = "Rate must be between 0% and 45% p.a.";
    }

    const tenureRaw = Number(inputs.tenureValue);
    const maxAllowed = tenureUnit === "years" ? 30 : 360;
    if (inputs.tenureValue.trim() === "" || !Number.isFinite(tenureRaw)) {
      errors.tenureValue = `Enter tenure in ${tenureUnit}.`;
    } else if (!Number.isInteger(tenureRaw) || tenureRaw < 1 || tenureRaw > maxAllowed) {
      errors.tenureValue = `Tenure must be a whole number between 1 and ${maxAllowed} ${tenureUnit}.`;
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const tenureMonths = tenureUnit === "years" ? tenureRaw * 12 : tenureRaw;
      const result = calculateLoanEmi({
        principal,
        annualRatePercent,
        tenureMonths,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          principal: err instanceof Error ? err.message : "Invalid loan inputs.",
        },
        result: null,
      };
    }
  }, [inputs, tenureUnit]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="General Loan EMI Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Personal, Home &amp; Education Loan Details
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Supports up to ₹50 Crore principal and 30 years (360 months).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setTenureUnit("years");
            setInputs(DEFAULT_STATE);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <CalculatorInput
            label="Loan Principal Amount"
            prefix="₹"
            value={inputs.principal}
            onChange={(val) => updateField("principal", val)}
            min={5000}
            max={500000000}
            step={25000}
            showSlider
            sliderMin={50000}
            sliderMax={10000000}
            sliderStep={50000}
            helperText={
              Number.isFinite(Number(inputs.principal)) && Number(inputs.principal) > 0
                ? formatINRCompact(Number(inputs.principal))
                : undefined
            }
            error={errors.principal}
          />

          <CalculatorInput
            label="Interest Rate (% p.a.)"
            suffix="% p.a."
            value={inputs.annualRatePercent}
            onChange={(val) => updateField("annualRatePercent", val)}
            min={0}
            max={45}
            step={0.1}
            showSlider
            sliderMin={6}
            sliderMax={24}
            sliderStep={0.1}
            error={errors.annualRatePercent}
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Tenure Unit
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    if (tenureUnit === "months") {
                      const yrs = Math.max(
                        1,
                        Math.min(30, Math.round(Number(inputs.tenureValue) / 12) || 1)
                      );
                      setTenureUnit("years");
                      updateField("tenureValue", String(yrs));
                    }
                  }}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    tenureUnit === "years"
                      ? "bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (tenureUnit === "years") {
                      const mos = Math.max(
                        1,
                        Math.min(360, Math.round(Number(inputs.tenureValue) * 12) || 12)
                      );
                      setTenureUnit("months");
                      updateField("tenureValue", String(mos));
                    }
                  }}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    tenureUnit === "months"
                      ? "bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Months
                </button>
              </div>
            </div>

            <CalculatorInput
              label={`Loan Tenure (${tenureUnit === "years" ? "Years" : "Months"})`}
              suffix={tenureUnit === "years" ? "Years" : "Months"}
              value={inputs.tenureValue}
              onChange={(val) => updateField("tenureValue", val)}
              min={1}
              max={tenureUnit === "years" ? 30 : 360}
              step={1}
              showSlider
              sliderMin={1}
              sliderMax={tenureUnit === "years" ? 30 : 120}
              sliderStep={1}
              error={errors.tenureValue}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          {result ? (
            <EmiResultView result={result} />
          ) : (
            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted loan inputs to compute your EMI and schedule.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
