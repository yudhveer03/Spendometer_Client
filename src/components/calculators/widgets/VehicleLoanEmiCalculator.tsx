"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { EmiResultView } from "@/components/calculators/widgets/EmiResultView";
import { calculateBikeLoanEmi, calculateCarLoanEmi } from "@/lib/calculators/emi";
import { formatINRCompact } from "@/lib/calculators/formatters";

interface VehicleLoanConfig {
  label: string;
  priceLabel: string;
  minPrice: number;
  maxPrice: number;
  priceStep: number;
  sliderMinPrice: number;
  sliderMaxPrice: number;
  sliderPriceStep: number;
  downPaymentStep: number;
  maxTenureYears: number;
  defaults: {
    vehiclePrice: string;
    downPayment: string;
    annualRatePercent: string;
    tenureYears: string;
  };
}

const VEHICLE_CONFIGS: Record<"car" | "bike", VehicleLoanConfig> = {
  car: {
    label: "Car",
    priceLabel: "Car On-Road Price",
    minPrice: 50_000,
    maxPrice: 10_00_00_000,
    priceStep: 25_000,
    sliderMinPrice: 3_00_000,
    sliderMaxPrice: 50_00_000,
    sliderPriceStep: 50_000,
    downPaymentStep: 10_000,
    maxTenureYears: 10,
    defaults: {
      vehiclePrice: "1200000",
      downPayment: "200000",
      annualRatePercent: "9",
      tenureYears: "5",
    },
  },
  bike: {
    label: "Bike",
    priceLabel: "Bike / Scooter On-Road Price",
    minPrice: 20_000,
    maxPrice: 50_00_000,
    priceStep: 5_000,
    sliderMinPrice: 50_000,
    sliderMaxPrice: 10_00_000,
    sliderPriceStep: 10_000,
    downPaymentStep: 5_000,
    maxTenureYears: 5,
    defaults: {
      vehiclePrice: "150000",
      downPayment: "30000",
      annualRatePercent: "11",
      tenureYears: "3",
    },
  },
};

interface VehicleLoanEmiCalculatorProps {
  variant: "car" | "bike";
}

export function VehicleLoanEmiCalculator({ variant }: VehicleLoanEmiCalculatorProps) {
  const cfg = VEHICLE_CONFIGS[variant];
  const [inputs, setInputs] = useState(cfg.defaults);

  const updateField = (field: keyof typeof cfg.defaults, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof cfg.defaults, string>> = {};

    const vehiclePrice = Number(inputs.vehiclePrice);
    if (inputs.vehiclePrice.trim() === "" || !Number.isFinite(vehiclePrice)) {
      errors.vehiclePrice = `Enter a valid ${cfg.label.toLowerCase()} on-road price.`;
    } else if (vehiclePrice < cfg.minPrice || vehiclePrice > cfg.maxPrice) {
      errors.vehiclePrice = `Price must be between ${formatINRCompact(cfg.minPrice)} and ${formatINRCompact(cfg.maxPrice)}.`;
    }

    const downPayment = Number(inputs.downPayment);
    if (inputs.downPayment.trim() === "" || !Number.isFinite(downPayment)) {
      errors.downPayment = "Enter a valid down payment (0 if none).";
    } else if (downPayment < 0) {
      errors.downPayment = "Down payment cannot be negative.";
    } else if (Number.isFinite(vehiclePrice) && downPayment >= vehiclePrice) {
      errors.downPayment = `Down payment must be less than the ${cfg.label.toLowerCase()} price.`;
    }

    const annualRatePercent = Number(inputs.annualRatePercent);
    if (inputs.annualRatePercent.trim() === "" || !Number.isFinite(annualRatePercent)) {
      errors.annualRatePercent = "Enter a valid annual interest rate.";
    } else if (annualRatePercent < 0 || annualRatePercent > 45) {
      errors.annualRatePercent = "Rate must be between 0% and 45% p.a.";
    }

    const tenureYears = Number(inputs.tenureYears);
    if (inputs.tenureYears.trim() === "" || !Number.isFinite(tenureYears)) {
      errors.tenureYears = "Enter loan tenure in years.";
    } else if (
      !Number.isInteger(tenureYears) ||
      tenureYears < 1 ||
      tenureYears > cfg.maxTenureYears
    ) {
      errors.tenureYears = `${cfg.label} loan tenure must be a whole number from 1 to ${cfg.maxTenureYears} years.`;
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const compute = variant === "car" ? calculateCarLoanEmi : calculateBikeLoanEmi;
      const result = compute({
        vehiclePrice,
        downPayment,
        annualRatePercent,
        tenureYears,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          vehiclePrice: err instanceof Error ? err.message : "Invalid loan inputs.",
        },
        result: null,
      };
    }
  }, [cfg, inputs, variant]);

  const { errors, result } = validation;

  return (
    <section
      aria-label={`${cfg.label} Loan EMI Calculator`}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Enter {cfg.label} &amp; Loan Details
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Calculations update instantly in Indian Rupees (₹).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setInputs(cfg.defaults)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <CalculatorInput
            label={cfg.priceLabel}
            prefix="₹"
            value={inputs.vehiclePrice}
            onChange={(val) => updateField("vehiclePrice", val)}
            min={cfg.minPrice}
            max={cfg.maxPrice}
            step={cfg.priceStep}
            showSlider
            sliderMin={cfg.sliderMinPrice}
            sliderMax={cfg.sliderMaxPrice}
            sliderStep={cfg.sliderPriceStep}
            helperText={
              Number.isFinite(Number(inputs.vehiclePrice)) && Number(inputs.vehiclePrice) > 0
                ? formatINRCompact(Number(inputs.vehiclePrice))
                : undefined
            }
            error={errors.vehiclePrice}
          />

          <CalculatorInput
            label="Down Payment"
            prefix="₹"
            value={inputs.downPayment}
            onChange={(val) => updateField("downPayment", val)}
            min={0}
            max={cfg.maxPrice - 1}
            step={cfg.downPaymentStep}
            showSlider
            sliderMin={0}
            sliderMax={
              Number.isFinite(Number(inputs.vehiclePrice)) &&
              Number(inputs.vehiclePrice) > cfg.minPrice
                ? Math.min(cfg.sliderMaxPrice, Math.round(Number(inputs.vehiclePrice) * 0.8))
                : cfg.sliderMinPrice
            }
            sliderStep={cfg.downPaymentStep}
            helperText={
              Number.isFinite(Number(inputs.downPayment)) && Number(inputs.downPayment) >= 0
                ? formatINRCompact(Number(inputs.downPayment))
                : undefined
            }
            error={errors.downPayment}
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
            sliderMax={22}
            sliderStep={0.1}
            error={errors.annualRatePercent}
          />

          <CalculatorInput
            label="Loan Tenure"
            suffix="Years"
            value={inputs.tenureYears}
            onChange={(val) => updateField("tenureYears", val)}
            min={1}
            max={cfg.maxTenureYears}
            step={1}
            showSlider
            sliderMin={1}
            sliderMax={cfg.maxTenureYears}
            sliderStep={1}
            helperText={
              Number.isFinite(Number(inputs.tenureYears)) && Number(inputs.tenureYears) >= 1
                ? `${Math.round(Number(inputs.tenureYears) * 12)} months`
                : undefined
            }
            error={errors.tenureYears}
          />
        </div>

        <div className="lg:col-span-7">
          {result ? (
            <EmiResultView
              result={result}
              downPayment={result.downPayment}
              totalOwnershipOutflow={result.totalOwnershipOutflow}
            />
          ) : (
            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted input values to compute your {cfg.label.toLowerCase()}{" "}
                loan EMI and schedule.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
