import { describe, expect, it } from "vitest";
import { calculateFuelCost, calculateRunningCost } from "@/lib/calculators/fuel-running";

describe("Vehicle Running Cost and Fuel Cost calculators", () => {
  it("computes monthly, annual, and per-km running cost breakdown", () => {
    const result = calculateRunningCost({
      monthlyDistanceKm: 1_000,
      fuelPricePerLitre: 100,
      mileageKmPerLitre: 20,
      annualInsurance: 24_000,
      annualMaintenance: 12_000,
      monthlyParkingAndTolls: 1_000,
      monthlyEmiOrDepreciation: 10_000,
    });

    // Fuel: ₹5/km -> ₹5,000/mo
    // Upkeep & Insurance: (24k + 12k)/12 = ₹3,000/mo
    // Parking: ₹1,000/mo -> Operating = ₹9,000/mo (₹9/km)
    // Total with EMI: ₹19,000/mo (₹19/km)
    expect(result.fuelCostPerKm).toBe(5);
    expect(result.operatingCostPerKm).toBe(9);
    expect(result.totalCostPerKm).toBe(19);
    expect(result.monthlyFuelCost).toBe(5_000);
    expect(result.monthlyOperatingCost).toBe(9_000);
    expect(result.monthlyTotalCost).toBe(19_000);
    expect(result.annualTotalCost).toBe(2_28_000);
  });

  it("computes trip fuel required, cost per passenger, and round-trip totals", () => {
    const result = calculateFuelCost({
      distanceKm: 150,
      mileageKmPerLitre: 15,
      fuelPricePerLitre: 105,
      isRoundTrip: true,
      passengers: 3,
    });

    // Round trip = 300 km -> 20 L -> ₹2,100 total -> ₹700/person -> ₹7/km
    expect(result.effectiveDistanceKm).toBe(300);
    expect(result.fuelRequiredLitres).toBe(20);
    expect(result.totalFuelCost).toBe(2_100);
    expect(result.costPerKm).toBe(7);
    expect(result.costPerPassenger).toBe(700);
  });

  it("rejects out-of-range fuel or distance values", () => {
    expect(() =>
      calculateFuelCost({
        distanceKm: 0,
        mileageKmPerLitre: 15,
        fuelPricePerLitre: 100,
        isRoundTrip: false,
        passengers: 1,
      })
    ).toThrow(/Trip distance/);
  });
});
