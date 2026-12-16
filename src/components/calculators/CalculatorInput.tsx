"use client";

import { useId } from "react";

interface CalculatorInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  helperText?: string;
  error?: string;
  showSlider?: boolean;
  sliderMin?: number;
  sliderMax?: number;
  sliderStep?: number;
}

export function CalculatorInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  helperText,
  error,
  showSlider = false,
  sliderMin,
  sliderMax,
  sliderStep,
}: CalculatorInputProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const numericValue = Number(value);
  const effectiveSliderMin = sliderMin ?? min ?? 0;
  const effectiveSliderMax = sliderMax ?? max ?? 100;
  const clampedSliderValue = Number.isFinite(numericValue)
    ? Math.min(effectiveSliderMax, Math.max(effectiveSliderMin, numericValue))
    : effectiveSliderMin;

  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          {label}
        </label>
        {helperText ? (
          <span id={helperId} className="text-xs text-slate-500 dark:text-slate-400">
            {helperText}
          </span>
        ) : null}
      </div>

      <div
        className={`flex items-center rounded-xl border bg-white px-3 py-2 transition focus-within:ring-2 dark:bg-slate-950 ${
          error
            ? "border-rose-500 focus-within:border-rose-500 focus-within:ring-rose-500/20"
            : "border-slate-300 focus-within:border-emerald-600 focus-within:ring-emerald-600/20 dark:border-slate-700 dark:focus-within:border-emerald-500"
        }`}
      >
        {prefix ? (
          <span className="mr-2 text-sm font-semibold text-slate-500 select-none dark:text-slate-400">
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          className="tabular-nums w-full bg-transparent text-base font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
        />
        {suffix ? (
          <span className="ml-2 shrink-0 text-xs font-medium text-slate-500 select-none dark:text-slate-400">
            {suffix}
          </span>
        ) : null}
      </div>

      {showSlider ? (
        <input
          type="range"
          aria-label={`${label} slider`}
          min={effectiveSliderMin}
          max={effectiveSliderMax}
          step={sliderStep ?? step}
          value={clampedSliderValue}
          onChange={(e) => onChange(e.target.value)}
          className="h-1.5 w-full cursor-pointer accent-emerald-600 dark:accent-emerald-500"
        />
      ) : null}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
