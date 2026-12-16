import { describe, expect, it } from "vitest";
import {
  calculateFd,
  calculateRd,
  calculateSimpleAndCompoundInterest,
} from "@/lib/calculators/savings";

describe("FD, RD, and Simple/Compound Interest calculators", () => {
  it("computes Indian quarterly-compounded FD accurately for ₹1,00,000 at 7% for 5 years", () => {
    const result = calculateFd({
      principal: 1_00_000,
      annualRatePercent: 7,
      tenureMonths: 60,
      compoundingPerYear: 4,
    });

    // 100000 * (1 + 0.07/4)^20 = 141477.82 -> ₹1,41,478
    expect(result.maturityAmount).toBe(1_41_478);
    expect(result.totalInterest).toBe(41_478);
    expect(result.effectiveAnnualYieldPercent).toBe(7.19);
    expect(result.schedule).toHaveLength(5);
  });

  it("supports non-multiple-of-12 FD tenures cleanly", () => {
    const result = calculateFd({
      principal: 50_000,
      annualRatePercent: 6.5,
      tenureMonths: 18,
      compoundingPerYear: 4,
    });

    expect(result.maturityAmount).toBe(55_077);
    expect(result.schedule).toHaveLength(2);
    expect(result.schedule[1].periodLabel).toBe("18 Months");
  });

  it("computes Indian quarterly-compounded RD for ₹5,000/mo at 7% for 12 months", () => {
    const result = calculateRd({
      monthlyDeposit: 5_000,
      annualRatePercent: 7,
      tenureMonths: 12,
      compoundingPerYear: 4,
    });

    expect(result.totalDeposited).toBe(60_000);
    expect(result.maturityAmount).toBe(62_311);
    expect(result.totalInterest).toBe(2_311);
    expect(result.schedule.length).toBeGreaterThanOrEqual(4);
  });

  it("compares Simple Interest vs Compound Interest accurately", () => {
    const result = calculateSimpleAndCompoundInterest({
      principal: 1_00_000,
      annualRatePercent: 10,
      tenureYears: 5,
      compoundingPerYear: 1,
    });

    expect(result.simpleInterest).toBe(50_000);
    expect(result.simpleMaturity).toBe(1_50_000);
    expect(result.compoundInterest).toBe(61_051);
    expect(result.compoundMaturity).toBe(1_61_051);
    expect(result.compoundingAdvantage).toBe(11_051);
    expect(result.yearlySchedule).toHaveLength(5);
  });

  it("rejects negative interest rates or sub-minimum deposits", () => {
    expect(() => calculateFd({ principal: 500, annualRatePercent: 7, tenureMonths: 12 })).toThrow(
      /at least ₹1,000/
    );
    expect(() =>
      calculateRd({ monthlyDeposit: 1000, annualRatePercent: -1, tenureMonths: 12 })
    ).toThrow(/cannot be negative/);
  });
});
