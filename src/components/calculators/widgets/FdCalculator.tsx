"use client";

import { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { BreakdownBar } from "@/components/calculators/BreakdownBar";
import { YearlyComparisonChart } from "@/components/calculators/YearlyComparisonChart";
import { calculateFd, type CompoundingFrequency } from "@/lib/calculators/savings";
import { formatINR, formatINRCompact } from "@/lib/calculators/formatters";

const DEFAULT_STATE = {
  principal: "200000",
  annualRatePercent: "7.1",
  tenureValue: "5",
};

export function FdCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_STATE);
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
  const [compoundingPerYear, setCompoundingPerYear] = useState<CompoundingFrequency>(4);
  const selectId = useId();

  const updateField = (field: keyof typeof DEFAULT_STATE, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof DEFAULT_STATE, string>> = {};

    const principal = Number(inputs.principal);
    if (inputs.principal.trim() === "" || !Number.isFinite(principal)) {
      errors.principal = "Enter a valid deposit amount.";
    } else if (principal < 1_000 || principal > 10_00_00_000) {
      errors.principal = "FD amount must be between ₹1,000 and ₹10 Crore.";
    }

    const annualRatePercent = Number(inputs.annualRatePercent);
    if (inputs.annualRatePercent.trim() === "" || !Number.isFinite(annualRatePercent)) {
      errors.annualRatePercent = "Enter a valid annual interest rate.";
    } else if (annualRatePercent < 0 || annualRatePercent > 25) {
      errors.annualRatePercent = "FD rate must be between 0% and 25% p.a.";
    }

    const tenureRaw = Number(inputs.tenureValue);
    const maxAllowed = tenureUnit === "years" ? 20 : 240;
    if (inputs.tenureValue.trim() === "" || !Number.isFinite(tenureRaw)) {
      errors.tenureValue = `Enter FD tenure in ${tenureUnit}.`;
    } else if (!Number.isInteger(tenureRaw) || tenureRaw < 1 || tenureRaw > maxAllowed) {
      errors.tenureValue = `Tenure must be a whole number from 1 to ${maxAllowed} ${tenureUnit}.`;
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const tenureMonths = tenureUnit === "years" ? tenureRaw * 12 : tenureRaw;
      const result = calculateFd({
        principal,
        annualRatePercent,
        tenureMonths,
        compoundingPerYear,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          principal: err instanceof Error ? err.message : "Invalid FD inputs.",
        },
        result: null,
      };
    }
  }, [compoundingPerYear, inputs, tenureUnit]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="Fixed Deposit Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Fixed Deposit (FD) Parameters
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Indian banks typically compound FD interest quarterly.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setTenureUnit("years");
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
            label="Deposit Principal"
            prefix="₹"
            value={inputs.principal}
            onChange={(val) => updateField("principal", val)}
            min={1000}
            max={100000000}
            step={5000}
            showSlider
            sliderMin={10000}
            sliderMax={5000000}
            sliderStep={10000}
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
            max={25}
            step={0.1}
            showSlider
            sliderMin={3}
            sliderMax={12}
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
                        Math.min(20, Math.round(Number(inputs.tenureValue) / 12) || 1)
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
                        Math.min(240, Math.round(Number(inputs.tenureValue) * 12) || 12)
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
              label={`FD Tenure (${tenureUnit === "years" ? "Years" : "Months"})`}
              suffix={tenureUnit === "years" ? "Years" : "Months"}
              value={inputs.tenureValue}
              onChange={(val) => updateField("tenureValue", val)}
              min={1}
              max={tenureUnit === "years" ? 20 : 240}
              step={1}
              showSlider
              sliderMin={1}
              sliderMax={tenureUnit === "years" ? 15 : 60}
              sliderStep={1}
              error={errors.tenureValue}
            />
          </div>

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
              <option value={4}>Quarterly (Indian Bank Standard)</option>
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
                  FD Maturity Amount
                </p>
                <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
                  {formatINR(result.maturityAmount)}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {formatINRCompact(result.maturityAmount)} · Effective Annual Yield:{" "}
                  <strong>{result.effectiveAnnualYieldPercent}%</strong>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Invested Principal</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.principal)}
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
                primaryLabel="Principal"
                primaryValue={result.principal}
                primaryPercent={result.principalSharePercent}
                secondaryLabel="Interest Earned"
                secondaryValue={result.totalInterest}
                secondaryPercent={result.interestSharePercent}
              />

              {result.schedule.length > 0 ? (
                <YearlyComparisonChart
                  title="Fixed Deposit Growth by Period"
                  seriesALabel="Closing Balance"
                  seriesBLabel="Principal"
                  data={result.schedule.map((row) => ({
                    label: row.periodLabel,
                    seriesA: row.closingBalance,
                    seriesB: result.principal,
                  }))}
                />
              ) : null}
            </>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted inputs to calculate your FD maturity value.
              </p>
            </div>
          )}
        </div>
      </div>

      {result && result.schedule.length > 0 ? (
        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
            FD Growth Schedule
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Period
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Opening Balance
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Interest Earned
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Closing Balance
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
                      {formatINR(row.openingBalance)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-emerald-700 dark:text-emerald-400">
                      {formatINR(row.interestEarned)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                      {formatINR(row.closingBalance)}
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
