import { describe, expect, it } from "vitest";
import { calculateBikeLoanEmi, calculateCarLoanEmi, calculateLoanEmi } from "@/lib/calculators/emi";

describe("Loan & Car Loan EMI calculator", () => {
  it("matches known EMI and interest for ₹10 Lakh at 9% over 5 years", () => {
    const result = calculateLoanEmi({
      principal: 10_00_000,
      annualRatePercent: 9,
      tenureMonths: 60,
    });

    expect(result.monthlyEmi).toBe(20758);
    expect(result.totalPayment).toBe(1245501);
    expect(result.totalInterest).toBe(245501);
    expect(result.yearlySchedule).toHaveLength(5);
    expect(result.monthlySchedule).toHaveLength(60);
    expect(result.monthlySchedule[59].closingBalance).toBe(0);
  });

  it("handles 0% interest loans without division by zero", () => {
    const result = calculateLoanEmi({
      principal: 1_20_000,
      annualRatePercent: 0,
      tenureMonths: 12,
    });

    expect(result.monthlyEmi).toBe(10000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayment).toBe(120000);
  });

  it("computes car loan EMI using vehicle price minus down payment", () => {
    const result = calculateCarLoanEmi({
      vehiclePrice: 12_00_000,
      downPayment: 2_00_000,
      annualRatePercent: 9,
      tenureYears: 5,
    });

    expect(result.principal).toBe(10_00_000);
    expect(result.monthlyEmi).toBe(20758);
    expect(result.totalOwnershipOutflow).toBe(1445501);
  });

  it("rejects invalid inputs such as down payment >= vehicle price", () => {
    expect(() =>
      calculateCarLoanEmi({
        vehiclePrice: 5_00_000,
        downPayment: 5_00_000,
        annualRatePercent: 9,
        tenureYears: 5,
      })
    ).toThrow(/Down payment must be less/);
  });

  it("computes two-wheeler bike loan EMI cleanly", () => {
    const result = calculateBikeLoanEmi({
      vehiclePrice: 1_50_000,
      downPayment: 30_000,
      annualRatePercent: 11,
      tenureYears: 3,
    });

    expect(result.principal).toBe(1_20_000);
    expect(result.monthlyEmi).toBe(3929);
    expect(result.yearlySchedule).toHaveLength(3);
  });
});
