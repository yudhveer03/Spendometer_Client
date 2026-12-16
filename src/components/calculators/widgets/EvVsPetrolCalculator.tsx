"use client";

import { useMemo, useState } from "react";
import { Zap, Fuel, RotateCcw } from "lucide-react";
import { CalculatorInput } from "@/components/calculators/CalculatorInput";
import { YearlyComparisonChart } from "@/components/calculators/YearlyComparisonChart";
import { calculateEvVsPetrol } from "@/lib/calculators/ev-vs-petrol";
import { formatINR, formatINRCompact, formatIndianNumber } from "@/lib/calculators/formatters";

const PRESETS = {
  compactCar: {
    label: "Compact SUV",
    values: {
      evPrice: "1500000",
      petrolPrice: "1150000",
      monthlyDistanceKm: "1200",
      ownershipYears: "7",
      petrolFuelPricePerLitre: "103",
      petrolMileageKmPerLitre: "16",
      electricityRatePerKwh: "8",
      evEfficiencyKmPerKwh: "7",
      evAnnualMaintenance: "6000",
      petrolAnnualMaintenance: "14000",
    },
  },
  hatchback: {
    label: "Hatchback",
    values: {
      evPrice: "1050000",
      petrolPrice: "800000",
      monthlyDistanceKm: "1000",
      ownershipYears: "7",
      petrolFuelPricePerLitre: "103",
      petrolMileageKmPerLitre: "18",
      electricityRatePerKwh: "8",
      evEfficiencyKmPerKwh: "8",
      evAnnualMaintenance: "5000",
      petrolAnnualMaintenance: "11000",
    },
  },
  twoWheeler: {
    label: "Scooter / 2W",
    values: {
      evPrice: "135000",
      petrolPrice: "100000",
      monthlyDistanceKm: "800",
      ownershipYears: "5",
      petrolFuelPricePerLitre: "103",
      petrolMileageKmPerLitre: "45",
      electricityRatePerKwh: "8",
      evEfficiencyKmPerKwh: "30",
      evAnnualMaintenance: "2000",
      petrolAnnualMaintenance: "4500",
    },
  },
};

type FormState = typeof PRESETS.compactCar.values;

export function EvVsPetrolCalculator() {
  const [inputs, setInputs] = useState<FormState>(PRESETS.compactCar.values);

  const updateField = (field: keyof FormState, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const validation = useMemo(() => {
    const errors: Partial<Record<keyof FormState, string>> = {};

    const parseCheck = (
      field: keyof FormState,
      label: string,
      min: number,
      max: number,
      integerOnly = false
    ) => {
      const raw = inputs[field];
      const num = Number(raw);
      if (raw.trim() === "" || !Number.isFinite(num)) {
        errors[field] = `Enter a valid ${label}.`;
        return 0;
      }
      if (integerOnly && !Number.isInteger(num)) {
        errors[field] = `${label} must be a whole number.`;
        return 0;
      }
      if (num < min || num > max) {
        errors[field] = `${label} must be between ${min} and ${max}.`;
        return 0;
      }
      return num;
    };

    const evPrice = parseCheck("evPrice", "EV on-road price", 25_000, 5_00_00_000);
    const petrolPrice = parseCheck("petrolPrice", "petrol on-road price", 25_000, 5_00_00_000);
    const monthlyDistanceKm = parseCheck("monthlyDistanceKm", "monthly distance", 50, 20_000);
    const ownershipYears = parseCheck("ownershipYears", "ownership years", 1, 20, true);
    const petrolFuelPricePerLitre = parseCheck("petrolFuelPricePerLitre", "petrol price", 20, 300);
    const petrolMileageKmPerLitre = parseCheck("petrolMileageKmPerLitre", "petrol mileage", 3, 100);
    const electricityRatePerKwh = parseCheck(
      "electricityRatePerKwh",
      "electricity tariff",
      0.5,
      50
    );
    const evEfficiencyKmPerKwh = parseCheck("evEfficiencyKmPerKwh", "EV efficiency", 1, 60);
    const evAnnualMaintenance = parseCheck("evAnnualMaintenance", "EV maintenance", 0, 5_00_000);
    const petrolAnnualMaintenance = parseCheck(
      "petrolAnnualMaintenance",
      "petrol maintenance",
      0,
      5_00_000
    );

    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }

    try {
      const result = calculateEvVsPetrol({
        evPrice,
        petrolPrice,
        monthlyDistanceKm,
        ownershipYears,
        petrolFuelPricePerLitre,
        petrolMileageKmPerLitre,
        electricityRatePerKwh,
        evEfficiencyKmPerKwh,
        evAnnualMaintenance,
        petrolAnnualMaintenance,
      });
      return { errors, result };
    } catch (err) {
      return {
        errors: {
          evPrice: err instanceof Error ? err.message : "Invalid inputs.",
        },
        result: null,
      };
    }
  }, [inputs]);

  const { errors, result } = validation;

  return (
    <section
      aria-label="EV vs Petrol Total Cost Calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Compare EV vs Petrol Ownership Costs
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Load an Indian segment preset or enter your own vehicle and fuel figures.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => setInputs(preset.values)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setInputs(PRESETS.compactCar.values)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Usage Assumptions</h3>
          <CalculatorInput
            label="Monthly Distance"
            suffix="km"
            value={inputs.monthlyDistanceKm}
            onChange={(val) => updateField("monthlyDistanceKm", val)}
            min={50}
            max={20000}
            step={50}
            showSlider
            sliderMin={200}
            sliderMax={4000}
            sliderStep={100}
            error={errors.monthlyDistanceKm}
          />
          <CalculatorInput
            label="Ownership Horizon"
            suffix="Years"
            value={inputs.ownershipYears}
            onChange={(val) => updateField("ownershipYears", val)}
            min={1}
            max={20}
            step={1}
            showSlider
            sliderMin={1}
            sliderMax={12}
            sliderStep={1}
            error={errors.ownershipYears}
          />
        </div>

        <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/30 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <Zap className="h-4 w-4" aria-hidden="true" />
            Electric Vehicle (EV)
          </h3>
          <CalculatorInput
            label="EV On-Road Price"
            prefix="₹"
            value={inputs.evPrice}
            onChange={(val) => updateField("evPrice", val)}
            min={25000}
            max={50000000}
            step={25000}
            helperText={
              Number.isFinite(Number(inputs.evPrice)) && Number(inputs.evPrice) > 0
                ? formatINRCompact(Number(inputs.evPrice))
                : undefined
            }
            error={errors.evPrice}
          />
          <CalculatorInput
            label="Electricity Tariff"
            prefix="₹"
            suffix="/ kWh"
            value={inputs.electricityRatePerKwh}
            onChange={(val) => updateField("electricityRatePerKwh", val)}
            min={0.5}
            max={50}
            step={0.5}
            error={errors.electricityRatePerKwh}
          />
          <CalculatorInput
            label="EV Real Efficiency"
            suffix="km / kWh"
            value={inputs.evEfficiencyKmPerKwh}
            onChange={(val) => updateField("evEfficiencyKmPerKwh", val)}
            min={1}
            max={60}
            step={0.5}
            error={errors.evEfficiencyKmPerKwh}
          />
          <CalculatorInput
            label="Annual EV Maintenance"
            prefix="₹"
            suffix="/ yr"
            value={inputs.evAnnualMaintenance}
            onChange={(val) => updateField("evAnnualMaintenance", val)}
            min={0}
            max={500000}
            step={500}
            error={errors.evAnnualMaintenance}
          />
        </div>

        <div className="space-y-4 rounded-xl border border-amber-200 bg-amber-50/30 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-amber-800 dark:text-amber-300">
            <Fuel className="h-4 w-4" aria-hidden="true" />
            Petrol Vehicle
          </h3>
          <CalculatorInput
            label="Petrol On-Road Price"
            prefix="₹"
            value={inputs.petrolPrice}
            onChange={(val) => updateField("petrolPrice", val)}
            min={25000}
            max={50000000}
            step={25000}
            helperText={
              Number.isFinite(Number(inputs.petrolPrice)) && Number(inputs.petrolPrice) > 0
                ? formatINRCompact(Number(inputs.petrolPrice))
                : undefined
            }
            error={errors.petrolPrice}
          />
          <CalculatorInput
            label="Petrol Fuel Price"
            prefix="₹"
            suffix="/ L"
            value={inputs.petrolFuelPricePerLitre}
            onChange={(val) => updateField("petrolFuelPricePerLitre", val)}
            min={20}
            max={300}
            step={1}
            error={errors.petrolFuelPricePerLitre}
          />
          <CalculatorInput
            label="Real-World Mileage"
            suffix="km / L"
            value={inputs.petrolMileageKmPerLitre}
            onChange={(val) => updateField("petrolMileageKmPerLitre", val)}
            min={3}
            max={100}
            step={0.5}
            error={errors.petrolMileageKmPerLitre}
          />
          <CalculatorInput
            label="Annual Petrol Service"
            prefix="₹"
            suffix="/ yr"
            value={inputs.petrolAnnualMaintenance}
            onChange={(val) => updateField("petrolAnnualMaintenance", val)}
            min={0}
            max={500000}
            step={500}
            error={errors.petrolAnnualMaintenance}
          />
        </div>
      </div>

      {result ? (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                  {inputs.ownershipYears}-Year Ownership Verdict (
                  {formatIndianNumber(result.totalDistanceKm)} km)
                </p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                  {result.cheaperOption === "EV" && (
                    <>
                      EV saves{" "}
                      <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
                        {formatINR(result.netSavingsWithEv)}
                      </span>
                    </>
                  )}
                  {result.cheaperOption === "Petrol" && (
                    <>
                      Petrol saves{" "}
                      <span className="tabular-nums text-amber-700 dark:text-amber-400">
                        {formatINR(Math.abs(result.netSavingsWithEv))}
                      </span>
                    </>
                  )}
                  {result.cheaperOption === "Equal" && "Both cost roughly the same"}
                </p>
              </div>

              <div className="rounded-xl bg-white/90 px-4 py-3 text-sm shadow-xs dark:bg-slate-900/90">
                <p className="text-xs text-slate-500 dark:text-slate-400">EV Break-Even Point</p>
                <p className="tabular-nums font-bold text-slate-900 dark:text-white">
                  {result.breakEvenYears === null
                    ? "Does not break even"
                    : result.breakEvenYears === 0
                      ? "Cheaper from Day 1"
                      : `${result.breakEvenYears} Years (${formatIndianNumber(result.breakEvenKm ?? 0)} km)`}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">EV Total Cost</p>
              <p className="tabular-nums mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {formatINR(result.evTotalOwnershipCost)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatINRCompact(result.evTotalOwnershipCost)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Petrol Total Cost</p>
              <p className="tabular-nums mt-1 text-lg font-bold text-amber-700 dark:text-amber-400">
                {formatINR(result.petrolTotalOwnershipCost)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatINRCompact(result.petrolTotalOwnershipCost)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">EV Energy Cost / km</p>
              <p className="tabular-nums mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {formatINR(result.evCostPerKm, { decimals: 2 })} / km
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatINR(result.evAnnualEnergyCost)} / year
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">Petrol Fuel Cost / km</p>
              <p className="tabular-nums mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {formatINR(result.petrolCostPerKm, { decimals: 2 })} / km
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatINR(result.petrolAnnualFuelCost)} / year
              </p>
            </div>
          </div>

          <YearlyComparisonChart
            title="Cumulative Total Cost of Ownership (EV vs Petrol)"
            seriesALabel="EV Cumulative Cost"
            seriesBLabel="Petrol Cumulative Cost"
            data={result.yearlySchedule.map((row) => ({
              label: `Yr ${row.year}`,
              seriesA: row.cumulativeEvCost,
              seriesB: row.cumulativePetrolCost,
            }))}
          />

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Timeline
                  </th>
                  <th scope="col" className="px-4 py-3">
                    EV Cumulative Cost
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Petrol Cumulative Cost
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Net Savings with EV
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                {result.yearlySchedule.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                      {row.year === 0 ? "Day 0 (Purchase)" : `End of Year ${row.year}`}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-slate-700 dark:text-slate-300">
                      {formatINR(row.cumulativeEvCost)}
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-slate-700 dark:text-slate-300">
                      {formatINR(row.cumulativePetrolCost)}
                    </td>
                    <td
                      className={`tabular-nums px-4 py-2.5 font-semibold ${
                        row.cumulativeSavingsWithEv >= 0
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {row.cumulativeSavingsWithEv >= 0
                        ? `+${formatINR(row.cumulativeSavingsWithEv)}`
                        : formatINR(row.cumulativeSavingsWithEv)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex min-h-[160px] items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
          <p className="text-sm font-medium text-rose-700 dark:text-rose-300">
            Please correct the highlighted fields to compare EV and Petrol costs.
          </p>
        </div>
      )}
    </section>
  );
}
