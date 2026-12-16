"use client";

import { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { calculateFuelCost } from "@/lib/calculators/fuel-running";
import { formatINR, formatIndianNumber } from "@/lib/calculators/formatters";

const DEFAULT_STATE = {
  distanceKm: "240",
  mileageKmPerLitre: "16",
  fuelPricePerLitre: "103",
  passengers: "2",
};

export function FuelCostCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_STATE);
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const checkboxId = useId();

  const updateField = (field: keyof typeof DEFAULT_STATE, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof typeof DEFAULT_STATE, string>> = {};

    const distanceKm = Number(inputs.distanceKm);
    if (inputs.distanceKm.trim() === "" || !Number.isFinite(distanceKm)) {
      errors.distanceKm = "Enter a valid trip distance.";
    } else if (distanceKm <= 0 || distanceKm > 50_000) {
      errors.distanceKm = "Distance must be between 1 km and 50,000 km.";
    }

    const mileageKmPerLitre = Number(inputs.mileageKmPerLitre);
    if (inputs.mileageKmPerLitre.trim() === "" || !Number.isFinite(mileageKmPerLitre)) {
      errors.mileageKmPerLitre = "Enter a valid mileage.";
    } else if (mileageKmPerLitre < 2 || mileageKmPerLitre > 120) {
      errors.mileageKmPerLitre = "Mileage must be between 2 and 120 km/L.";
    }

    const fuelPricePerLitre = Number(inputs.fuelPricePerLitre);
    if (inputs.fuelPricePerLitre.trim() === "" || !Number.isFinite(fuelPricePerLitre)) {
      errors.fuelPricePerLitre = "Enter fuel price per litre.";
    } else if (fuelPricePerLitre < 1 || fuelPricePerLitre > 300) {
      errors.fuelPricePerLitre = "Fuel price must be between ₹1 and ₹300/L.";
    }

    const passengers = Number(inputs.passengers);
    if (inputs.passengers.trim() === "" || !Number.isFinite(passengers)) {
      errors.passengers = "Enter passenger count.";
    } else if (!Number.isInteger(passengers) || passengers < 1 || passengers > 50) {
      errors.passengers = "Passengers must be a whole number from 1 to 50.";
    }

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const result = calculateFuelCost({
        distanceKm,
        mileageKmPerLitre,
        fuelPricePerLitre,
        isRoundTrip,
        passengers,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          distanceKm: err instanceof Error ? err.message : "Invalid inputs.",
        },
        result: null,
      };
    }
  }, [inputs, isRoundTrip]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="Fuel Cost Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Trip &amp; Commute Fuel Cost Estimator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Calculate fuel quantity, highway road-trip split, and monthly office commute spend.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsRoundTrip(false);
            setInputs(DEFAULT_STATE);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <CalculatorInput
            label="Trip Distance"
            suffix="km"
            value={inputs.distanceKm}
            onChange={(val) => updateField("distanceKm", val)}
            min={1}
            max={50000}
            step={5}
            error={errors.distanceKm}
          />
          <CalculatorInput
            label="Vehicle Mileage"
            suffix="km / L"
            value={inputs.mileageKmPerLitre}
            onChange={(val) => updateField("mileageKmPerLitre", val)}
            min={2}
            max={120}
            step={0.5}
            error={errors.mileageKmPerLitre}
          />
          <CalculatorInput
            label="Fuel Price (Petrol / Diesel / CNG)"
            prefix="₹"
            suffix="/ L or kg"
            value={inputs.fuelPricePerLitre}
            onChange={(val) => updateField("fuelPricePerLitre", val)}
            min={1}
            max={300}
            step={0.5}
            error={errors.fuelPricePerLitre}
          />
          <CalculatorInput
            label="Passengers Sharing Fuel"
            suffix="people"
            value={inputs.passengers}
            onChange={(val) => updateField("passengers", val)}
            min={1}
            max={50}
            step={1}
            error={errors.passengers}
          />

          <label
            htmlFor={checkboxId}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
          >
            <input
              id={checkboxId}
              type="checkbox"
              checked={isRoundTrip}
              onChange={(e) => setIsRoundTrip(e.target.checked)}
              className="h-4 w-4 rounded accent-emerald-600"
            />
            Count as Round Trip (2× distance)
          </label>
        </div>

        <div className="space-y-5 lg:col-span-7">
          {result ? (
            <>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                  Total Fuel Cost ({formatIndianNumber(result.effectiveDistanceKm)} km)
                </p>
                <p className="tabular-nums mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
                  {formatINR(result.totalFuelCost)}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Requires{" "}
                  <strong className="tabular-nums">{result.fuelRequiredLitres} litres/kg</strong> of
                  fuel
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Fuel Cost / km</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.costPerKm, { decimals: 2 })}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Split Per Person</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                    {formatINR(result.costPerPassenger)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-xs text-slate-500 dark:text-slate-400">If 22 Commutes/Mo</p>
                  <p className="tabular-nums mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {formatINR(result.monthly22DaysCost)}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
                    <tr>
                      <th scope="col" className="px-4 py-3">
                        Usage Scenario
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Distance
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Fuel Needed
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Estimated Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                    {[
                      { label: "Single Trip", factor: 1 },
                      { label: "10 Trips", factor: 10 },
                      { label: "Monthly (22 Working Days)", factor: 22 },
                      { label: "Annual (260 Days)", factor: 260 },
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                          {row.label}
                        </td>
                        <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                          {formatIndianNumber(Math.round(result.effectiveDistanceKm * row.factor))}{" "}
                          km
                        </td>
                        <td className="tabular-nums px-4 py-2.5 text-slate-600 dark:text-slate-300">
                          {(result.fuelRequiredLitres * row.factor).toFixed(1)} L
                        </td>
                        <td className="tabular-nums px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                          {formatINR(result.totalFuelCost * row.factor)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
              <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
                Please fix the highlighted inputs to calculate fuel cost.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
