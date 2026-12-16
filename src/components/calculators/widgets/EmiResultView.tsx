"use client";

import { useState } from "react";
import { BreakdownBar } from "@/components/calculators/BreakdownBar";
import { YearlyComparisonChart } from "@/components/calculators/YearlyComparisonChart";
import { formatINR, formatINRCompact } from "@/lib/calculators/formatters";
import type { LoanEmiResult } from "@/lib/calculators/emi";

interface EmiResultViewProps {
  result: LoanEmiResult;
  downPayment?: number;
  totalOwnershipOutflow?: number;
}

export function EmiResultView({ result, downPayment, totalOwnershipOutflow }: EmiResultViewProps) {
  const [scheduleMode, setScheduleMode] = useState<"yearly" | "monthly">("yearly");

  return (
    <>
      <div className="space-y-5">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
            Estimated Monthly EMI
          </p>
          <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            {formatINR(result.monthlyEmi)}
            <span className="ml-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
              / month
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Loan Principal: <strong className="tabular-nums">{formatINR(result.principal)}</strong>{" "}
            ({formatINRCompact(result.principal)}) for {result.tenureMonths} months
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Loan Principal</p>
            <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
              {formatINR(result.principal)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Interest</p>
            <p className="tabular-nums mt-1 text-base font-bold text-amber-600 dark:text-amber-400">
              {formatINR(result.totalInterest)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Bank Outflow</p>
            <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
              {formatINR(result.totalPayment)}
            </p>
          </div>
        </div>

        <BreakdownBar
          primaryLabel="Principal"
          primaryValue={result.principal}
          primaryPercent={result.principalSharePercent}
          secondaryLabel="Interest"
          secondaryValue={result.totalInterest}
          secondaryPercent={result.interestSharePercent}
        />

        <YearlyComparisonChart
          title="Year-by-Year Principal vs Interest Paid"
          seriesALabel="Principal Paid"
          seriesBLabel="Interest Paid"
          data={result.yearlySchedule.map((row) => ({
            label: `Yr ${row.year}`,
            seriesA: row.principalPaid,
            seriesB: row.interestPaid,
          }))}
        />
      </div>

      <div className="mt-8 border-t border-slate-200 pt-6 lg:col-span-12 dark:border-slate-800">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Amortization Schedule
            </h3>
            {typeof downPayment === "number" && typeof totalOwnershipOutflow === "number" ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Total outflow including {formatINR(downPayment)} down payment:{" "}
                <strong className="tabular-nums">{formatINR(totalOwnershipOutflow)}</strong>
              </p>
            ) : null}
          </div>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setScheduleMode("yearly")}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                scheduleMode === "yearly"
                  ? "bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Yearly
            </button>
            <button
              type="button"
              onClick={() => setScheduleMode("monthly")}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition ${
                scheduleMode === "monthly"
                  ? "bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              First 24 Months
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th scope="col" className="px-4 py-3">
                  {scheduleMode === "yearly" ? "Year" : "Month"}
                </th>
                <th scope="col" className="px-4 py-3">
                  Opening Balance
                </th>
                <th scope="col" className="px-4 py-3">
                  Principal Paid
                </th>
                <th scope="col" className="px-4 py-3">
                  Interest Paid
                </th>
                <th scope="col" className="px-4 py-3">
                  Closing Balance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
              {scheduleMode === "yearly"
                ? result.yearlySchedule.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                        Year {row.year}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                        {formatINR(row.openingBalance)}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 text-emerald-700 dark:text-emerald-400">
                        {formatINR(row.principalPaid)}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 text-amber-700 dark:text-amber-400">
                        {formatINR(row.interestPaid)}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                        {formatINR(row.closingBalance)}
                      </td>
                    </tr>
                  ))
                : result.monthlySchedule.slice(0, 24).map((row) => (
                    <tr key={row.month} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                        Month {row.month}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                        {formatINR(row.openingBalance)}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 text-emerald-700 dark:text-emerald-400">
                        {formatINR(row.principalPaid)}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 text-amber-700 dark:text-amber-400">
                        {formatINR(row.interestPaid)}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                        {formatINR(row.closingBalance)}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
