import { roundTo } from "@/lib/calculators/formatters";

export interface EvVsPetrolInput {
  evPrice: number;
  petrolPrice: number;
  monthlyDistanceKm: number;
  ownershipYears: number;
  petrolFuelPricePerLitre: number;
  petrolMileageKmPerLitre: number;
  electricityRatePerKwh: number;
  evEfficiencyKmPerKwh: number;
  evAnnualMaintenance: number;
  petrolAnnualMaintenance: number;
}

export interface EvVsPetrolYearRow {
  year: number;
  cumulativeEvCost: number;
  cumulativePetrolCost: number;
  cumulativeSavingsWithEv: number;
}

export interface EvVsPetrolResult {
  totalDistanceKm: number;
  evCostPerKm: number;
  petrolCostPerKm: number;
  evAnnualEnergyCost: number;
  petrolAnnualFuelCost: number;
  evTotalEnergyCost: number;
  petrolTotalFuelCost: number;
  evTotalMaintenance: number;
  petrolTotalMaintenance: number;
  evTotalOwnershipCost: number;
  petrolTotalOwnershipCost: number;
  netSavingsWithEv: number;
  cheaperOption: "EV" | "Petrol" | "Equal";
  breakEvenYears: number | null;
  breakEvenKm: number | null;
  yearlySchedule: EvVsPetrolYearRow[];
}

export function validateEvVsPetrolInput(input: EvVsPetrolInput): string | null {
  if (!Number.isFinite(input.evPrice) || input.evPrice < 25_000 || input.evPrice > 5_00_00_000) {
    return "EV on-road price must be between ₹25,000 and ₹5 Crore.";
  }
  if (
    !Number.isFinite(input.petrolPrice) ||
    input.petrolPrice < 25_000 ||
    input.petrolPrice > 5_00_00_000
  ) {
    return "Petrol vehicle on-road price must be between ₹25,000 and ₹5 Crore.";
  }
  if (
    !Number.isFinite(input.monthlyDistanceKm) ||
    input.monthlyDistanceKm < 50 ||
    input.monthlyDistanceKm > 20_000
  ) {
    return "Monthly distance must be between 50 km and 20,000 km.";
  }
  if (
    !Number.isFinite(input.ownershipYears) ||
    !Number.isInteger(input.ownershipYears) ||
    input.ownershipYears < 1 ||
    input.ownershipYears > 20
  ) {
    return "Ownership horizon must be a whole number between 1 and 20 years.";
  }
  if (
    !Number.isFinite(input.petrolFuelPricePerLitre) ||
    input.petrolFuelPricePerLitre < 20 ||
    input.petrolFuelPricePerLitre > 300
  ) {
    return "Petrol price must be between ₹20 and ₹300 per litre.";
  }
  if (
    !Number.isFinite(input.petrolMileageKmPerLitre) ||
    input.petrolMileageKmPerLitre < 3 ||
    input.petrolMileageKmPerLitre > 100
  ) {
    return "Petrol mileage must be between 3 and 100 km/litre.";
  }
  if (
    !Number.isFinite(input.electricityRatePerKwh) ||
    input.electricityRatePerKwh < 0.5 ||
    input.electricityRatePerKwh > 50
  ) {
    return "Electricity tariff must be between ₹0.50 and ₹50 per kWh.";
  }
  if (
    !Number.isFinite(input.evEfficiencyKmPerKwh) ||
    input.evEfficiencyKmPerKwh < 1 ||
    input.evEfficiencyKmPerKwh > 60
  ) {
    return "EV efficiency must be between 1 and 60 km/kWh.";
  }
  if (
    !Number.isFinite(input.evAnnualMaintenance) ||
    input.evAnnualMaintenance < 0 ||
    input.evAnnualMaintenance > 5_00_000
  ) {
    return "Annual EV maintenance must be between ₹0 and ₹5,00,000.";
  }
  if (
    !Number.isFinite(input.petrolAnnualMaintenance) ||
    input.petrolAnnualMaintenance < 0 ||
    input.petrolAnnualMaintenance > 5_00_000
  ) {
    return "Annual Petrol maintenance must be between ₹0 and ₹5,00,000.";
  }
  return null;
}

/**
 * Compares Total Cost of Ownership (purchase + energy/fuel + maintenance)
 * between an Electric Vehicle and a Petrol vehicle in India.
 */
export function calculateEvVsPetrol(input: EvVsPetrolInput): EvVsPetrolResult {
  const error = validateEvVsPetrolInput(input);
  if (error) {
    throw new Error(error);
  }

  const annualDistanceKm = input.monthlyDistanceKm * 12;
  const totalDistanceKm = annualDistanceKm * input.ownershipYears;

  const evCostPerKm = input.electricityRatePerKwh / input.evEfficiencyKmPerKwh;
  const petrolCostPerKm = input.petrolFuelPricePerLitre / input.petrolMileageKmPerLitre;

  const evAnnualEnergyCost = annualDistanceKm * evCostPerKm;
  const petrolAnnualFuelCost = annualDistanceKm * petrolCostPerKm;

  const evAnnualRunning = evAnnualEnergyCost + input.evAnnualMaintenance;
  const petrolAnnualRunning = petrolAnnualFuelCost + input.petrolAnnualMaintenance;

  const evTotalOwnershipCost = input.evPrice + evAnnualRunning * input.ownershipYears;
  const petrolTotalOwnershipCost = input.petrolPrice + petrolAnnualRunning * input.ownershipYears;

  const netSavingsWithEv = petrolTotalOwnershipCost - evTotalOwnershipCost;
  let cheaperOption: "EV" | "Petrol" | "Equal" = "Equal";
  if (Math.round(netSavingsWithEv) > 0) cheaperOption = "EV";
  else if (Math.round(netSavingsWithEv) < 0) cheaperOption = "Petrol";

  const upfrontDiff = input.evPrice - input.petrolPrice;
  const annualRunningSavings = petrolAnnualRunning - evAnnualRunning;

  let breakEvenYears: number | null = null;
  let breakEvenKm: number | null = null;

  if (upfrontDiff <= 0) {
    breakEvenYears = 0;
    breakEvenKm = 0;
  } else if (annualRunningSavings > 0) {
    breakEvenYears = roundTo(upfrontDiff / annualRunningSavings, 1);
    breakEvenKm = roundTo((upfrontDiff / annualRunningSavings) * annualDistanceKm, 0);
  }

  const yearlySchedule: EvVsPetrolYearRow[] = [];
  for (let year = 0; year <= input.ownershipYears; year++) {
    const cumEv = input.evPrice + evAnnualRunning * year;
    const cumPetrol = input.petrolPrice + petrolAnnualRunning * year;
    yearlySchedule.push({
      year,
      cumulativeEvCost: roundTo(cumEv, 0),
      cumulativePetrolCost: roundTo(cumPetrol, 0),
      cumulativeSavingsWithEv: roundTo(cumPetrol - cumEv, 0),
    });
  }

  return {
    totalDistanceKm: roundTo(totalDistanceKm, 0),
    evCostPerKm: roundTo(evCostPerKm, 2),
    petrolCostPerKm: roundTo(petrolCostPerKm, 2),
    evAnnualEnergyCost: roundTo(evAnnualEnergyCost, 0),
    petrolAnnualFuelCost: roundTo(petrolAnnualFuelCost, 0),
    evTotalEnergyCost: roundTo(evAnnualEnergyCost * input.ownershipYears, 0),
    petrolTotalFuelCost: roundTo(petrolAnnualFuelCost * input.ownershipYears, 0),
    evTotalMaintenance: roundTo(input.evAnnualMaintenance * input.ownershipYears, 0),
    petrolTotalMaintenance: roundTo(input.petrolAnnualMaintenance * input.ownershipYears, 0),
    evTotalOwnershipCost: roundTo(evTotalOwnershipCost, 0),
    petrolTotalOwnershipCost: roundTo(petrolTotalOwnershipCost, 0),
    netSavingsWithEv: roundTo(netSavingsWithEv, 0),
    cheaperOption,
    breakEvenYears,
    breakEvenKm,
    yearlySchedule,
  };
}
