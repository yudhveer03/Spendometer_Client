"use client";

import { formatINRCompact } from "@/lib/calculators/formatters";

export interface ChartDataPoint {
  label: string;
  seriesA: number;
  seriesB: number;
}

interface YearlyComparisonChartProps {
  title: string;
  seriesALabel: string;
  seriesBLabel: string;
  data: ChartDataPoint[];
}

/**
 * Lightweight, zero-dependency SVG dual-bar chart for multi-year financial & TCO trends.
 */
export function YearlyComparisonChart({
  title,
  seriesALabel,
  seriesBLabel,
  data,
}: YearlyComparisonChartProps) {
  if (data.length === 0) return null;

  // Cap bar density on ultra-long tenures by sampling evenly if > 15 points.
  const displayData =
    data.length <= 15
      ? data
      : data.filter(
          (_, idx) =>
            idx === 0 || idx === data.length - 1 || idx % Math.ceil(data.length / 12) === 0
        );

  const maxVal = Math.max(
    1,
    ...displayData.flatMap((d) => [Math.max(0, d.seriesA), Math.max(0, d.seriesB)])
  );

  const chartHeight = 160;
  const barGroupWidth = 44;
  const svgWidth = Math.max(320, displayData.length * barGroupWidth + 32);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</h3>
        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
            {seriesALabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-500 dark:bg-amber-400" />
            {seriesBLabel}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${chartHeight + 34}`}
          className="h-48 w-full min-w-[320px]"
          role="img"
          aria-label={title}
        >
          {[0.25, 0.5, 0.75, 1].map((fraction) => {
            const y = chartHeight - fraction * (chartHeight - 16);
            return (
              <line
                key={fraction}
                x1={8}
                x2={svgWidth - 8}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity={0.12}
                strokeDasharray="3 3"
              />
            );
          })}

          {displayData.map((point, index) => {
            const groupX = 16 + index * barGroupWidth;
            const heightA = (Math.max(0, point.seriesA) / maxVal) * (chartHeight - 20);
            const heightB = (Math.max(0, point.seriesB) / maxVal) * (chartHeight - 20);
            const yA = chartHeight - heightA;
            const yB = chartHeight - heightB;

            return (
              <g key={point.label}>
                <rect
                  x={groupX + 4}
                  y={yA}
                  width={13}
                  height={Math.max(2, heightA)}
                  rx={3}
                  className="fill-emerald-600 dark:fill-emerald-500"
                >
                  <title>{`${point.label} — ${seriesALabel}: ${formatINRCompact(point.seriesA)}`}</title>
                </rect>
                <rect
                  x={groupX + 20}
                  y={yB}
                  width={13}
                  height={Math.max(2, heightB)}
                  rx={3}
                  className="fill-amber-500 dark:fill-amber-400"
                >
                  <title>{`${point.label} — ${seriesBLabel}: ${formatINRCompact(point.seriesB)}`}</title>
                </rect>
                <text
                  x={groupX + 18}
                  y={chartHeight + 18}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px] dark:fill-slate-400"
                >
                  {point.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
