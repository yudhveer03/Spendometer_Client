"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { BreakdownBar } from "@/components/calculators/BreakdownBar";
import { YearlyComparisonChart } from "@/components/calculators/YearlyComparisonChart";
import { calculateSip } from "@/lib/calculators/sip";
import { formatINR, formatINRCompact } from "@/lib/calculators/formatters";

const DEFAULT_STATE = {
  monthlyInvestment: "10000",
  annualReturnPercent: "12",
  tenureYears: "15",
  annualStepUpPercent: "0",
};

export function SipCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_STATE);

  const updateField = (field: keyof typeof DEFAULT_STATE, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof DEFAULT_STATE, string>> = {};

    const monthlyInvestment = Number(inputs.monthlyInvestment);
    if (inputs.monthlyInvestment.trim() === "" || !Number.isFinite(monthlyInvestment)) {
      errors.monthlyInvestment = "Enter a valid monthly SIP amount.";
    } else if (monthlyInvestment < 100 || monthlyInvestment > 1_00_00_000) {
      errors.monthlyInvestment = "Monthly SIP must be between ₹100 and ₹1 Crore.";
    }

    const annualReturnPercent = Number(inputs.annualReturnPercent);
    if (inputs.annualReturnPercent.trim() === "" || !Number.isFinite(annualReturnPercent)) {
      errors.annualReturnPercent = "Enter expected annual return (%).";
    } else if (annualReturnPercent < 0 || annualReturnPercent > 35) {
      errors.annualReturnPercent = "Expected return must be between 0% and 35% p.a.";
    }

    const tenureYears = Number(inputs.tenureYears);
    if (inputs.tenureYears.trim() === "" || !Number.isFinite(tenureYears)) {
      errors.tenureYears = "Enter investment duration in years.";
    } else if (!Number.isInteger(tenureYears) || tenureYears < 1 || tenureYears > 40) {
      errors.tenureYears = "Tenure must be a whole number from 1 to 40 years.";
    }

    const annualStepUpPercent = Number(inputs.annualStepUpPercent);
    if (inputs.annualStepUpPercent.trim() === "" || !Number.isFinite(annualStepUpPercent)) {
      errors.annualStepUpPercent = "Enter annual step-up % (0 for flat SIP).";
    } else if (annualStepUpPercent < 0 || annualStepUpPercent > 50) {
      errors.annualStepUpPercent = "Step-up must be between 0% and 50%.";
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const result = calculateSip({
        monthlyInvestment,
        annualReturnPercent,
        tenureYears,
        annualStepUpPercent,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          monthlyInvestment: err instanceof Error ? err.message : "Invalid SIP inputs.",
        },
        result: null,
      };
    }
  }, [inputs]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="SIP Return Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Configure Your Monthly SIP
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Includes optional annual Step-Up SIP to model salary increments.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setInputs(DEFAULT_STATE)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <CalculatorInput
            label="Monthly SIP Investment"
            prefix="₹"
            value={inputs.monthlyInvestment}
            onChange={(val) => updateField("monthlyInvestment", val)}
            min={100}
            max={10000000}
            step={500}
            showSlider
            sliderMin={500}
            sliderMax={100000}
            sliderStep={500}
            helperText={
              Number.isFinite(Number(inputs.monthlyInvestment)) &&
              Number(inputs.monthlyInvestment) > 0
                ? formatINRCompact(Number(inputs.monthlyInvestment))
                : undefined
            }
            error={errors.monthlyInvestment}
          />

          <CalculatorInput
            label="Expected Annual Return"
            suffix="% p.a."
            value={inputs.annualReturnPercent}
            onChange={(val) => updateField("annualReturnPercent", val)}
            min={0}
            max={35}
            step={0.5}
            showSlider
            sliderMin={4}
            sliderMax={22}
            sliderStep={0.5}
            error={errors.annualReturnPercent}
          />

          <CalculatorInput
            label="Investment Tenure"
            suffix="Years"
            value={inputs.tenureYears}
            onChange={(val) => updateField("tenureYears", val)}
            min={1}
            max={40}
            step={1}
            showSlider
            sliderMin={1}
            sliderMax={35}
            sliderStep={1}
            error={errors.tenureYears}
          />

          <CalculatorInput
            label="Annual SIP Step-Up (Optional)"
            suffix="% / yr"
            value={inputs.annualStepUpPercent}
            onChange={(val) => updateField("annualStepUpPercent", val)}
            min={0}
            max={50}
            step={1}
            showSlider
            sliderMin={0}
            sliderMax={25}
            sliderStep={1}
            helperText="0% for flat SIP"
            error={errors.annualStepUpPercent}
          />
        </div>

        <div className="space-y-5 lg:col-span-7">
          {result ? (
            <>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                  Estimated Maturity Corpus
                </p>
                <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
                  {formatINR(result.estimatedValue)}
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  {formatINRCompact(result.estimatedValue)} after {result.tenureYears} years
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Total Invested</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.totalInvested)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatINRCompact(result.totalInvested)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Estimated Wealth Gained
                  </p>
                  <p className="tabular-nums mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                    {formatINR(result.wealthGained)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatINRCompact(result.wealthGained)}
                  </p>
                </div>
              </div>

              <BreakdownBar
                primaryLabel="Invested Amount"
                primaryValue={result.totalInvested}
                primaryPercent={result.investedSharePercent}
                secondaryLabel="Wealth Gained"
                secondaryValue={result.wealthGained}
                secondaryPercent={result.gainSharePercent}
              />

              <YearlyComparisonChart
                title="Wealth Growth Over Time (Invested vs Maturity Corpus)"
                seriesALabel="Total Value"
                seriesBLabel="Cumulative Invested"
                data={result.yearlySchedule.map((row) => ({
                  label: `Yr ${row.year}`,
                  seriesA: row.estimatedValue,
                  seriesB: row.cumulativeInvested,
                }))}
              />
            </>
          ) : (
            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted SIP inputs to view your wealth projection.
              </p>
            </div>
          )}
        </div>
      </div>

      {result ? (
        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
            Year-by-Year SIP Projection
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Year
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Monthly SIP
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Total Invested
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Wealth Gained
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Expected Value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {result.yearlySchedule.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                      Year {row.year}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      {formatINR(row.monthlySip)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      {formatINR(row.cumulativeInvested)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-emerald-700 dark:text-emerald-400">
                      {formatINR(row.wealthGained)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                      {formatINR(row.estimatedValue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}
