"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { BreakdownBar } from "@/components/calculators/BreakdownBar";
import { calculateRunningCost } from "@/lib/calculators/fuel-running";
import { formatINR, formatIndianNumber } from "@/lib/calculators/formatters";

const PRESETS = {
  petrolCar: {
    label: "Petrol Car",
    values: {
      monthlyDistanceKm: "1000",
      fuelPricePerLitre: "103",
      mileageKmPerLitre: "15",
      annualInsurance: "22000",
      annualMaintenance: "12000",
      monthlyParkingAndTolls: "1000",
      monthlyEmiOrDepreciation: "0",
    },
  },
  bike: {
    label: "Commuter Bike",
    values: {
      monthlyDistanceKm: "800",
      fuelPricePerLitre: "103",
      mileageKmPerLitre: "50",
      annualInsurance: "2500",
      annualMaintenance: "4000",
      monthlyParkingAndTolls: "200",
      monthlyEmiOrDepreciation: "0",
    },
  },
  evCar: {
    label: "Electric Car (kWh)",
    values: {
      monthlyDistanceKm: "1200",
      fuelPricePerLitre: "8",
      mileageKmPerLitre: "7",
      annualInsurance: "26000",
      annualMaintenance: "6000",
      monthlyParkingAndTolls: "1000",
      monthlyEmiOrDepreciation: "0",
    },
  },
};

type FormState = typeof PRESETS.petrolCar.values;

export function RunningCostCalculator() {
  const [inputs, setInputs] = useState<FormState>(PRESETS.petrolCar.values);

  const updateField = (field: keyof FormState, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof FormState, string>> = {};

    const parseRange = (field: keyof FormState, label: string, min: number, max: number) => {
      const raw = inputs[field];
      const num = Number(raw);
      if (raw.trim() === "" || !Number.isFinite(num)) {
        errors[field] = `Enter a valid ${label}.`;
        return 0;
      }
      if (num < min || num > max) {
        errors[field] = `${label} must be between ${min} and ${max}.`;
        return 0;
      }
      return num;
    };

    const monthlyDistanceKm = parseRange("monthlyDistanceKm", "monthly distance", 50, 20_000);
    const fuelPricePerLitre = parseRange("fuelPricePerLitre", "fuel/energy price", 1, 300);
    const mileageKmPerLitre = parseRange("mileageKmPerLitre", "mileage", 2, 120);
    const annualInsurance = parseRange("annualInsurance", "annual insurance", 0, 5_00_000);
    const annualMaintenance = parseRange("annualMaintenance", "annual service", 0, 5_00_000);
    const monthlyParkingAndTolls = parseRange(
      "monthlyParkingAndTolls",
      "monthly parking & tolls",
      0,
      1_00_000
    );
    const monthlyEmiOrDepreciation = parseRange(
      "monthlyEmiOrDepreciation",
      "monthly EMI/depreciation",
      0,
      5_00_000
    );

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const result = calculateRunningCost({
        monthlyDistanceKm,
        fuelPricePerLitre,
        mileageKmPerLitre,
        annualInsurance,
        annualMaintenance,
        monthlyParkingAndTolls,
        monthlyEmiOrDepreciation,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          monthlyDistanceKm: err instanceof Error ? err.message : "Invalid inputs.",
        },
        result: null,
      };
    }
  }, [inputs]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="Car and Bike Running Cost Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            True Vehicle Running Cost (₹ / km)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Accounts for fuel/energy, insurance, maintenance, tolls, and optional EMI/depreciation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => setInputs(preset.values)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setInputs(PRESETS.petrolCar.values)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          <CalculatorInput
            label="Monthly Distance"
            suffix="km"
            value={inputs.monthlyDistanceKm}
            onChange={(val) => updateField("monthlyDistanceKm", val)}
            min={50}
            max={20000}
            step={50}
            error={errors.monthlyDistanceKm}
          />
          <CalculatorInput
            label="Fuel / Unit Price"
            prefix="₹"
            suffix="/ L or kWh"
            value={inputs.fuelPricePerLitre}
            onChange={(val) => updateField("fuelPricePerLitre", val)}
            min={1}
            max={300}
            step={1}
            error={errors.fuelPricePerLitre}
          />
          <CalculatorInput
            label="Real-World Mileage"
            suffix="km / unit"
            value={inputs.mileageKmPerLitre}
            onChange={(val) => updateField("mileageKmPerLitre", val)}
            min={2}
            max={120}
            step={0.5}
            error={errors.mileageKmPerLitre}
          />
          <CalculatorInput
            label="Annual Insurance"
            prefix="₹"
            suffix="/ yr"
            value={inputs.annualInsurance}
            onChange={(val) => updateField("annualInsurance", val)}
            min={0}
            max={500000}
            step={500}
            error={errors.annualInsurance}
          />
          <CalculatorInput
            label="Annual Service & Tyres"
            prefix="₹"
            suffix="/ yr"
            value={inputs.annualMaintenance}
            onChange={(val) => updateField("annualMaintenance", val)}
            min={0}
            max={500000}
            step={500}
            error={errors.annualMaintenance}
          />
          <CalculatorInput
            label="Parking & FASTag Tolls"
            prefix="₹"
            suffix="/ mo"
            value={inputs.monthlyParkingAndTolls}
            onChange={(val) => updateField("monthlyParkingAndTolls", val)}
            min={0}
            max={100000}
            step={100}
            error={errors.monthlyParkingAndTolls}
          />
          <div className="sm:col-span-2">
            <CalculatorInput
              label="Monthly EMI or Depreciation (Optional)"
              prefix="₹"
              suffix="/ mo"
              value={inputs.monthlyEmiOrDepreciation}
              onChange={(val) => updateField("monthlyEmiOrDepreciation", val)}
              min={0}
              max={500000}
              step={500}
              helperText="Leave 0 for cash running cost only"
              error={errors.monthlyEmiOrDepreciation}
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          {result ? (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                  <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                    Operating Cost / km
                  </p>
                  <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                    {formatINR(result.operatingCostPerKm, { decimals: 2 })}
                    <span className="ml-1 text-sm font-medium text-slate-500">/ km</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Fuel alone:{" "}
                    <strong className="tabular-nums">
                      {formatINR(result.fuelCostPerKm, { decimals: 2 })}/km
                    </strong>
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Total Cost / km (incl. EMI)
                  </p>
                  <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
                    {formatINR(result.totalCostPerKm, { decimals: 2 })}
                    <span className="ml-1 text-sm font-medium text-slate-500">/ km</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {formatIndianNumber(result.annualDistanceKm)} km / year
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Fuel</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.monthlyFuelCost)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Upkeep</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.monthlyUpkeepAndInsurance + result.monthlyParkingAndTolls)}
                  </p>
                </div>
                <div className="col-span-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:col-span-1 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Annual Total</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                    {formatINR(result.annualTotalCost)}
                  </p>
                </div>
              </div>

              <BreakdownBar
                primaryLabel="Monthly Fuel"
                primaryValue={result.monthlyFuelCost}
                primaryPercent={result.fuelSharePercent}
                secondaryLabel="Insurance, Service & EMI"
                secondaryValue={result.monthlyTotalCost - result.monthlyFuelCost}
                secondaryPercent={result.nonFuelSharePercent}
              />
            </>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted fields to calculate vehicle running costs.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
