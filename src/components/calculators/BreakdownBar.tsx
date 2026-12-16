"use client";

import { formatINR } from "@/lib/calculators/formatters";

interface BreakdownBarProps {
  primaryLabel: string;
  primaryValue: number;
  primaryPercent: number;
  secondaryLabel: string;
  secondaryValue: number;
  secondaryPercent: number;
}

export function BreakdownBar({
  primaryLabel,
  primaryValue,
  primaryPercent,
  secondaryLabel,
  secondaryValue,
  secondaryPercent,
}: BreakdownBarProps) {
  const safePrimaryWidth = Math.max(0, Math.min(100, primaryPercent));
  const safeSecondaryWidth = Math.max(0, 100 - safePrimaryWidth);

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <div
        className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
        role="img"
        aria-label={`${primaryLabel}: ${primaryPercent}%, ${secondaryLabel}: ${secondaryPercent}%`}
      >
        <div
          className="bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
          style={{ width: `${safePrimaryWidth}%` }}
        />
        <div
          className="bg-amber-500 transition-all duration-300 dark:bg-amber-400"
          style={{ width: `${safeSecondaryWidth}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
          <span className="text-slate-600 dark:text-slate-300">
            {primaryLabel}:{" "}
            <strong className="tabular-nums text-slate-900 dark:text-white">
              {formatINR(primaryValue)}
            </strong>{" "}
            ({primaryPercent}%)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-amber-400" />
          <span className="text-slate-600 dark:text-slate-300">
            {secondaryLabel}:{" "}
            <strong className="tabular-nums text-slate-900 dark:text-white">
              {formatINR(secondaryValue)}
            </strong>{" "}
            ({secondaryPercent}%)
          </span>
        </div>
      </div>
    </div>
  );
}
