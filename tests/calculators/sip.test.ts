import { describe, expect, it } from "vitest";
import { calculateSip } from "@/lib/calculators/sip";

describe("SIP calculator", () => {
  it("matches standard SIP future value for ₹10,000/mo at 12% for 10 years", () => {
    const result = calculateSip({
      monthlyInvestment: 10_000,
      annualReturnPercent: 12,
      tenureYears: 10,
      annualStepUpPercent: 0,
    });

    expect(result.totalInvested).toBe(12_00_000);
    expect(result.estimatedValue).toBe(23_23_391);
    expect(result.wealthGained).toBe(11_23_391);
    expect(result.yearlySchedule).toHaveLength(10);
  });

  it("handles 0% return cleanly", () => {
    const result = calculateSip({
      monthlyInvestment: 5_000,
      annualReturnPercent: 0,
      tenureYears: 3,
    });

    expect(result.totalInvested).toBe(1_80_000);
    expect(result.estimatedValue).toBe(1_80_000);
    expect(result.wealthGained).toBe(0);
  });

  it("increases final corpus when annual step-up is applied", () => {
    const flat = calculateSip({
      monthlyInvestment: 10_000,
      annualReturnPercent: 12,
      tenureYears: 10,
      annualStepUpPercent: 0,
    });
    const stepped = calculateSip({
      monthlyInvestment: 10_000,
      annualReturnPercent: 12,
      tenureYears: 10,
      annualStepUpPercent: 10,
    });

    expect(stepped.totalInvested).toBeGreaterThan(flat.totalInvested);
    expect(stepped.estimatedValue).toBeGreaterThan(flat.estimatedValue);
  });

  it("rejects negative or tiny SIP amounts", () => {
    expect(() =>
      calculateSip({
        monthlyInvestment: 50,
        annualReturnPercent: 12,
        tenureYears: 5,
      })
    ).toThrow(/at least ₹100/);
  });
});
