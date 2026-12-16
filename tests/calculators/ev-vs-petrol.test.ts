import { describe, expect, it } from "vitest";
import { calculateEvVsPetrol } from "@/lib/calculators/ev-vs-petrol";

describe("EV vs Petrol total cost calculator", () => {
  it("computes per-km running cost, TCO, and break-even accurately", () => {
    const result = calculateEvVsPetrol({
      evPrice: 15_00_000,
      petrolPrice: 11_50_000,
      monthlyDistanceKm: 1_500,
      ownershipYears: 7,
      petrolFuelPricePerLitre: 100,
      petrolMileageKmPerLitre: 16,
      electricityRatePerKwh: 8,
      evEfficiencyKmPerKwh: 8,
      evAnnualMaintenance: 6_000,
      petrolAnnualMaintenance: 14_000,
    });

    // EV energy: ₹1/km * 18,000 km/yr = ₹18,000 + ₹6,000 = ₹24,000/yr
    // Petrol fuel: ₹6.25/km * 18,000 km/yr = ₹1,12,500 + ₹14,000 = ₹1,26,500/yr
    // Annual running savings = ₹1,02,500; upfront diff = ₹3,50,000 -> ~3.4 years
    expect(result.evCostPerKm).toBe(1);
    expect(result.petrolCostPerKm).toBe(6.25);
    expect(result.evAnnualEnergyCost).toBe(18_000);
    expect(result.petrolAnnualFuelCost).toBe(1_12_500);
    expect(result.cheaperOption).toBe("EV");
    expect(result.breakEvenYears).toBe(3.4);
    expect(result.yearlySchedule).toHaveLength(8);
  });

  it("reports null break-even when EV has higher upfront and no running savings", () => {
    const result = calculateEvVsPetrol({
      evPrice: 14_00_000,
      petrolPrice: 10_00_000,
      monthlyDistanceKm: 100,
      ownershipYears: 5,
      petrolFuelPricePerLitre: 100,
      petrolMileageKmPerLitre: 50,
      electricityRatePerKwh: 20,
      evEfficiencyKmPerKwh: 5,
      evAnnualMaintenance: 15_000,
      petrolAnnualMaintenance: 5_000,
    });

    expect(result.cheaperOption).toBe("Petrol");
    expect(result.breakEvenYears).toBeNull();
  });

  it("rejects invalid inputs such as zero petrol mileage", () => {
    expect(() =>
      calculateEvVsPetrol({
        evPrice: 15_00_000,
        petrolPrice: 11_50_000,
        monthlyDistanceKm: 1_200,
        ownershipYears: 5,
        petrolFuelPricePerLitre: 100,
        petrolMileageKmPerLitre: 0,
        electricityRatePerKwh: 8,
        evEfficiencyKmPerKwh: 7,
        evAnnualMaintenance: 6_000,
        petrolAnnualMaintenance: 14_000,
      })
    ).toThrow(/Petrol mileage/);
  });
});
