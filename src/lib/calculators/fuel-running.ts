import { roundTo } from "@/lib/calculators/formatters";

export interface RunningCostInput {
  monthlyDistanceKm: number;
  fuelPricePerLitre: number;
  mileageKmPerLitre: number;
  annualInsurance: number;
  annualMaintenance: number;
  monthlyParkingAndTolls: number;
  monthlyEmiOrDepreciation: number;
}

export interface RunningCostResult {
  monthlyDistanceKm: number;
  annualDistanceKm: number;
  fuelCostPerKm: number;
  operatingCostPerKm: number;
  totalCostPerKm: number;
  monthlyFuelCost: number;
  monthlyUpkeepAndInsurance: number;
  monthlyParkingAndTolls: number;
  monthlyOperatingCost: number;
  monthlyTotalCost: number;
  annualOperatingCost: number;
  annualTotalCost: number;
  fuelSharePercent: number;
  nonFuelSharePercent: number;
}

export interface FuelCostInput {
  distanceKm: number;
  mileageKmPerLitre: number;
  fuelPricePerLitre: number;
  isRoundTrip: boolean;
  passengers: number;
}

export interface FuelCostResult {
  effectiveDistanceKm: number;
  fuelRequiredLitres: number;
  totalFuelCost: number;
  costPerKm: number;
  costPerPassenger: number;
  monthly22DaysCost: number;
}

export function calculateRunningCost(input: RunningCostInput): RunningCostResult {
  if (
    !Number.isFinite(input.monthlyDistanceKm) ||
    input.monthlyDistanceKm < 50 ||
    input.monthlyDistanceKm > 20_000
  ) {
    throw new Error("Monthly distance must be between 50 km and 20,000 km.");
  }
  if (
    !Number.isFinite(input.fuelPricePerLitre) ||
    input.fuelPricePerLitre < 1 ||
    input.fuelPricePerLitre > 300
  ) {
    throw new Error("Fuel / energy price must be between ₹1 and ₹300 per unit.");
  }
  if (
    !Number.isFinite(input.mileageKmPerLitre) ||
    input.mileageKmPerLitre < 2 ||
    input.mileageKmPerLitre > 120
  ) {
    throw new Error("Mileage / efficiency must be between 2 and 120 km per unit.");
  }
  if (
    !Number.isFinite(input.annualInsurance) ||
    input.annualInsurance < 0 ||
    input.annualInsurance > 5_00_000
  ) {
    throw new Error("Annual insurance must be between ₹0 and ₹5,00,000.");
  }
  if (
    !Number.isFinite(input.annualMaintenance) ||
    input.annualMaintenance < 0 ||
    input.annualMaintenance > 5_00_000
  ) {
    throw new Error("Annual maintenance must be between ₹0 and ₹5,00,000.");
  }
  if (
    !Number.isFinite(input.monthlyParkingAndTolls) ||
    input.monthlyParkingAndTolls < 0 ||
    input.monthlyParkingAndTolls > 1_00_000
  ) {
    throw new Error("Monthly parking and tolls must be between ₹0 and ₹1,00,000.");
  }
  if (
    !Number.isFinite(input.monthlyEmiOrDepreciation) ||
    input.monthlyEmiOrDepreciation < 0 ||
    input.monthlyEmiOrDepreciation > 5_00_000
  ) {
    throw new Error("Monthly EMI/depreciation must be between ₹0 and ₹5,00,000.");
  }

  const fuelCostPerKmRaw = input.fuelPricePerLitre / input.mileageKmPerLitre;
  const monthlyFuelRaw = input.monthlyDistanceKm * fuelCostPerKmRaw;
  const monthlyUpkeepRaw = (input.annualInsurance + input.annualMaintenance) / 12;
  const monthlyOperatingRaw = monthlyFuelRaw + monthlyUpkeepRaw + input.monthlyParkingAndTolls;
  const monthlyTotalRaw = monthlyOperatingRaw + input.monthlyEmiOrDepreciation;

  const operatingCostPerKm = roundTo(monthlyOperatingRaw / input.monthlyDistanceKm, 2);
  const totalCostPerKm = roundTo(monthlyTotalRaw / input.monthlyDistanceKm, 2);

  const fuelSharePercent =
    monthlyTotalRaw > 0 ? roundTo((monthlyFuelRaw / monthlyTotalRaw) * 100, 1) : 0;
  const nonFuelSharePercent = roundTo(100 - fuelSharePercent, 1);

  return {
    monthlyDistanceKm: roundTo(input.monthlyDistanceKm, 0),
    annualDistanceKm: roundTo(input.monthlyDistanceKm * 12, 0),
    fuelCostPerKm: roundTo(fuelCostPerKmRaw, 2),
    operatingCostPerKm,
    totalCostPerKm,
    monthlyFuelCost: roundTo(monthlyFuelRaw, 0),
    monthlyUpkeepAndInsurance: roundTo(monthlyUpkeepRaw, 0),
    monthlyParkingAndTolls: roundTo(input.monthlyParkingAndTolls, 0),
    monthlyOperatingCost: roundTo(monthlyOperatingRaw, 0),
    monthlyTotalCost: roundTo(monthlyTotalRaw, 0),
    annualOperatingCost: roundTo(monthlyOperatingRaw * 12, 0),
    annualTotalCost: roundTo(monthlyTotalRaw * 12, 0),
    fuelSharePercent,
    nonFuelSharePercent,
  };
}

export function calculateFuelCost(input: FuelCostInput): FuelCostResult {
  if (!Number.isFinite(input.distanceKm) || input.distanceKm <= 0 || input.distanceKm > 50_000) {
    throw new Error("Trip distance must be between 1 km and 50,000 km.");
  }
  if (
    !Number.isFinite(input.mileageKmPerLitre) ||
    input.mileageKmPerLitre < 2 ||
    input.mileageKmPerLitre > 120
  ) {
    throw new Error("Vehicle mileage must be between 2 and 120 km/L.");
  }
  if (
    !Number.isFinite(input.fuelPricePerLitre) ||
    input.fuelPricePerLitre < 1 ||
    input.fuelPricePerLitre > 300
  ) {
    throw new Error("Fuel price must be between ₹1 and ₹300 per litre.");
  }
  if (
    !Number.isFinite(input.passengers) ||
    !Number.isInteger(input.passengers) ||
    input.passengers < 1 ||
    input.passengers > 50
  ) {
    throw new Error("Number of passengers must be between 1 and 50.");
  }

  const effectiveDistanceKm = input.distanceKm * (input.isRoundTrip ? 2 : 1);
  const fuelRequiredLitres = effectiveDistanceKm / input.mileageKmPerLitre;
  const totalFuelCost = fuelRequiredLitres * input.fuelPricePerLitre;
  const costPerKm = input.fuelPricePerLitre / input.mileageKmPerLitre;

  return {
    effectiveDistanceKm: roundTo(effectiveDistanceKm, 1),
    fuelRequiredLitres: roundTo(fuelRequiredLitres, 2),
    totalFuelCost: roundTo(totalFuelCost, 0),
    costPerKm: roundTo(costPerKm, 2),
    costPerPassenger: roundTo(totalFuelCost / input.passengers, 0),
    monthly22DaysCost: roundTo(totalFuelCost * 22, 0),
  };
}
