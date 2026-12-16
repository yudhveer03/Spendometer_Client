import { describe, expect, it } from "vitest";
import { formatINR, formatINRCompact, formatIndianNumber } from "@/lib/calculators/formatters";

describe("Indian currency and number formatters", () => {
  it("formats currency in Indian lakh/crore grouping", () => {
    expect(formatINR(123456)).toBe("₹1,23,456");
    expect(formatINR(1234567)).toBe("₹12,34,567");
    expect(formatINR(12345678)).toBe("₹1,23,45,678");
  });

  it("handles zero, negative zero, and decimals cleanly", () => {
    expect(formatINR(-0)).toBe("₹0");
    expect(formatINR(15499.45, { decimals: 2 })).toBe("₹15,499.45");
    expect(formatINR(Number.NaN)).toBe("₹0");
  });

  it("formats compact Indian units (Lakh / Crore)", () => {
    expect(formatINRCompact(45000)).toBe("₹45,000");
    expect(formatINRCompact(1250000)).toBe("₹12.50 Lakh");
    expect(formatINRCompact(14500000)).toBe("₹1.45 Crore");
    expect(formatINRCompact(14500000, { shortUnit: true })).toBe("₹1.45 Cr");
  });

  it("formats plain numbers using Indian grouping", () => {
    expect(formatIndianNumber(250000)).toBe("2,50,000");
    expect(formatIndianNumber(1050000.5, 1)).toBe("10,50,000.5");
  });
});
