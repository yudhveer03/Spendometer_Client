"use client";

import { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { YearlyComparisonChart } from "@/components/calculators/YearlyComparisonChart";
import {
  calculateSimpleAndCompoundInterest,
  type CompoundingFrequency,
} from "@/lib/calculators/savings";
import { formatINR, formatINRCompact } from "@/lib/calculators/formatters";

const DEFAULT_STATE = {
  principal: "100000",
  annualRatePercent: "10",
  tenureYears: "5",
};

export function InterestCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_STATE);
  const [compoundingPerYear, setCompoundingPerYear] = useState<CompoundingFrequency>(1);
  const selectId = useId();

  const updateField = (field: keyof typeof DEFAULT_STATE, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof DEFAULT_STATE, string>> = {};

    const principal = Number(inputs.principal);
    if (inputs.principal.trim() === "" || !Number.isFinite(principal)) {
      errors.principal = "Enter a valid principal amount.";
    } else if (principal < 100 || principal > 50_00_00_000) {
      errors.principal = "Principal must be between ₹100 and ₹50 Crore.";
    }

    const annualRatePercent = Number(inputs.annualRatePercent);
    if (inputs.annualRatePercent.trim() === "" || !Number.isFinite(annualRatePercent)) {
      errors.annualRatePercent = "Enter a valid annual rate.";
    } else if (annualRatePercent < 0 || annualRatePercent > 50) {
      errors.annualRatePercent = "Rate must be between 0% and 50% p.a.";
    }

    const tenureYears = Number(inputs.tenureYears);
    if (inputs.tenureYears.trim() === "" || !Number.isFinite(tenureYears)) {
      errors.tenureYears = "Enter duration in years.";
    } else if (!Number.isInteger(tenureYears) || tenureYears < 1 || tenureYears > 40) {
      errors.tenureYears = "Duration must be a whole number from 1 to 40 years.";
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const result = calculateSimpleAndCompoundInterest({
        principal,
        annualRatePercent,
        tenureYears,
        compoundingPerYear,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          principal: err instanceof Error ? err.message : "Invalid inputs.",
        },
        result: null,
      };
    }
  }, [compoundingPerYear, inputs]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="Simple and Compound Interest Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Compare Simple Interest vs Compound Interest
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            See side-by-side how compounding frequency accelerates growth over time.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCompoundingPerYear(1);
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
            label="Principal Amount"
            prefix="₹"
            value={inputs.principal}
            onChange={(val) => updateField("principal", val)}
            min={100}
            max={500000000}
            step={5000}
            showSlider
            sliderMin={5000}
            sliderMax={5000000}
            sliderStep={5000}
            helperText={
              Number.isFinite(Number(inputs.principal)) && Number(inputs.principal) > 0
                ? formatINRCompact(Number(inputs.principal))
                : undefined
            }
            error={errors.principal}
          />

          <CalculatorInput
            label="Annual Interest Rate"
            suffix="% p.a."
            value={inputs.annualRatePercent}
            onChange={(val) => updateField("annualRatePercent", val)}
            min={0}
            max={50}
            step={0.5}
            showSlider
            sliderMin={1}
            sliderMax={25}
            sliderStep={0.5}
            error={errors.annualRatePercent}
          />

          <CalculatorInput
            label="Time Period"
            suffix="Years"
            value={inputs.tenureYears}
            onChange={(val) => updateField("tenureYears", val)}
            min={1}
            max={40}
            step={1}
            showSlider
            sliderMin={1}
            sliderMax={30}
            sliderStep={1}
            error={errors.tenureYears}
          />

          <div className="space-y-1.5">
            <label
              htmlFor={selectId}
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Compound Interest Frequency
            </label>
            <select
              id={selectId}
              value={compoundingPerYear}
              onChange={(e) =>
                setCompoundingPerYear(Number(e.target.value) as CompoundingFrequency)
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value={1}>Yearly (Annual)</option>
              <option value={2}>Half-Yearly</option>
              <option value={4}>Quarterly</option>
              <option value={12}>Monthly</option>
            </select>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          {result ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                  <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                    Compound Interest Total
                  </p>
                  <p className="tabular-nums mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                    {formatINR(result.compoundMaturity)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Interest:{" "}
                    <strong className="tabular-nums">{formatINR(result.compoundInterest)}</strong>
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/60 dark:bg-amber-950/20">
                  <p className="text-xs font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                    Simple Interest Total
                  </p>
                  <p className="tabular-nums mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                    {formatINR(result.simpleMaturity)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Interest:{" "}
                    <strong className="tabular-nums">{formatINR(result.simpleInterest)}</strong>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Extra Earned via Compounding
                </p>
                <p className="tabular-nums mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  +{formatINR(result.compoundingAdvantage)}{" "}
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    ({formatINRCompact(result.compoundingAdvantage)})
                  </span>
                </p>
              </div>

              <YearlyComparisonChart
                title="Compound vs Simple Interest Growth"
                seriesALabel="Compound Balance"
                seriesBLabel="Simple Balance"
                data={result.yearlySchedule.map((row) => ({
                  label: `Yr ${row.year}`,
                  seriesA: row.compoundBalance,
                  seriesB: row.simpleBalance,
                }))}
              />
            </>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted inputs to compare simple and compound interest.
              </p>
            </div>
          )}
        </div>
      </div>

      {result ? (
        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
            Year-by-Year Comparison
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Year
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Simple Balance
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Compound Balance
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Compounding Extra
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
                      {formatINR(row.simpleBalance)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                      {formatINR(row.compoundBalance)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 font-medium text-emerald-700 dark:text-emerald-400">
                      +{formatINR(row.compoundingAdvantage)}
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
