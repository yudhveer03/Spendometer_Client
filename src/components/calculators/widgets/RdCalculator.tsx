"use client";

import { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { BreakdownBar } from "@/components/calculators/BreakdownBar";
import { YearlyComparisonChart } from "@/components/calculators/YearlyComparisonChart";
import { calculateRd, type CompoundingFrequency } from "@/lib/calculators/savings";
import { formatINR, formatINRCompact } from "@/lib/calculators/formatters";

const DEFAULT_STATE = {
  monthlyDeposit: "5000",
  annualRatePercent: "7",
  tenureMonths: "36",
};

export function RdCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_STATE);
  const [compoundingPerYear, setCompoundingPerYear] = useState<CompoundingFrequency>(4);
  const selectId = useId();

  const updateField = (field: keyof typeof DEFAULT_STATE, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof DEFAULT_STATE, string>> = {};

    const monthlyDeposit = Number(inputs.monthlyDeposit);
    if (inputs.monthlyDeposit.trim() === "" || !Number.isFinite(monthlyDeposit)) {
      errors.monthlyDeposit = "Enter a valid monthly deposit amount.";
    } else if (monthlyDeposit < 100 || monthlyDeposit > 50_00_000) {
      errors.monthlyDeposit = "Monthly RD deposit must be between ₹100 and ₹50 Lakh.";
    }

    const annualRatePercent = Number(inputs.annualRatePercent);
    if (inputs.annualRatePercent.trim() === "" || !Number.isFinite(annualRatePercent)) {
      errors.annualRatePercent = "Enter a valid annual interest rate.";
    } else if (annualRatePercent < 0 || annualRatePercent > 25) {
      errors.annualRatePercent = "RD rate must be between 0% and 25% p.a.";
    }

    const tenureMonths = Number(inputs.tenureMonths);
    if (inputs.tenureMonths.trim() === "" || !Number.isFinite(tenureMonths)) {
      errors.tenureMonths = "Enter tenure in months.";
    } else if (!Number.isInteger(tenureMonths) || tenureMonths < 3 || tenureMonths > 120) {
      errors.tenureMonths = "RD tenure must be a whole number from 3 to 120 months.";
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const result = calculateRd({
        monthlyDeposit,
        annualRatePercent,
        tenureMonths,
        compoundingPerYear,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          monthlyDeposit: err instanceof Error ? err.message : "Invalid RD inputs.",
        },
        result: null,
      };
    }
  }, [compoundingPerYear, inputs]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="Recurring Deposit Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Recurring Deposit (RD) Details
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Matches Indian bank &amp; India Post quarterly compounding on monthly installments.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCompoundingPerYear(4);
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
            label="Monthly RD Deposit"
            prefix="₹"
            value={inputs.monthlyDeposit}
            onChange={(val) => updateField("monthlyDeposit", val)}
            min={100}
            max={5000000}
            step={500}
            showSlider
            sliderMin={500}
            sliderMax={100000}
            sliderStep={500}
            helperText={
              Number.isFinite(Number(inputs.monthlyDeposit)) && Number(inputs.monthlyDeposit) > 0
                ? formatINRCompact(Number(inputs.monthlyDeposit))
                : undefined
            }
            error={errors.monthlyDeposit}
          />

          <CalculatorInput
            label="Annual Interest Rate"
            suffix="% p.a."
            value={inputs.annualRatePercent}
            onChange={(val) => updateField("annualRatePercent", val)}
            min={0}
            max={25}
            step={0.1}
            showSlider
            sliderMin={3}
            sliderMax={12}
            sliderStep={0.1}
            error={errors.annualRatePercent}
          />

          <CalculatorInput
            label="Tenure (Months)"
            suffix="Months"
            value={inputs.tenureMonths}
            onChange={(val) => updateField("tenureMonths", val)}
            min={3}
            max={120}
            step={3}
            showSlider
            sliderMin={6}
            sliderMax={120}
            sliderStep={3}
            helperText={
              Number.isFinite(Number(inputs.tenureMonths)) && Number(inputs.tenureMonths) >= 3
                ? `${(Number(inputs.tenureMonths) / 12).toFixed(1)} years`
                : undefined
            }
            error={errors.tenureMonths}
          />

          <div className="space-y-1.5">
            <label
              htmlFor={selectId}
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Compounding Frequency
            </label>
            <select
              id={selectId}
              value={compoundingPerYear}
              onChange={(e) =>
                setCompoundingPerYear(Number(e.target.value) as CompoundingFrequency)
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value={4}>Quarterly (Bank &amp; Post Office Standard)</option>
              <option value={12}>Monthly</option>
              <option value={2}>Half-Yearly</option>
              <option value={1}>Yearly</option>
            </select>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          {result ? (
            <>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                  RD Maturity Value
                </p>
                <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
                  {formatINR(result.maturityAmount)}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {formatINRCompact(result.maturityAmount)} over {result.tenureMonths} months
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Total Deposited</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.totalDeposited)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Total Interest Earned
                  </p>
                  <p className="tabular-nums mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                    {formatINR(result.totalInterest)}
                  </p>
                </div>
              </div>

              <BreakdownBar
                primaryLabel="Total Deposited"
                primaryValue={result.totalDeposited}
                primaryPercent={result.depositSharePercent}
                secondaryLabel="Interest Earned"
                secondaryValue={result.totalInterest}
                secondaryPercent={result.interestSharePercent}
              />

              <YearlyComparisonChart
                title="RD Balance vs Cumulative Deposit"
                seriesALabel="Total Balance"
                seriesBLabel="Deposited"
                data={result.schedule.map((row) => ({
                  label: row.periodLabel,
                  seriesA: row.balance,
                  seriesB: row.cumulativeDeposited,
                }))}
              />
            </>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted inputs to calculate your RD maturity value.
              </p>
            </div>
          )}
        </div>
      </div>

      {result ? (
        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
            RD Milestone Schedule
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Milestone
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Total Deposited
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Interest Earned
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Maturity Balance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {result.schedule.map((row) => (
                  <tr
                    key={row.periodLabel}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                      {row.periodLabel}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      {formatINR(row.cumulativeDeposited)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-emerald-700 dark:text-emerald-400">
                      {formatINR(row.interestEarned)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                      {formatINR(row.balance)}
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
