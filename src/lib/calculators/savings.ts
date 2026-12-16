import { roundTo } from "@/lib/calculators/formatters";

export type CompoundingFrequency = 1 | 2 | 4 | 12;

export interface FdInput {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
  compoundingPerYear?: CompoundingFrequency;
}

export interface FdPeriodRow {
  periodLabel: string;
  openingBalance: number;
  interestEarned: number;
  closingBalance: number;
}

export interface FdResult {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
  compoundingPerYear: CompoundingFrequency;
  maturityAmount: number;
  totalInterest: number;
  effectiveAnnualYieldPercent: number;
  principalSharePercent: number;
  interestSharePercent: number;
  schedule: FdPeriodRow[];
}

export interface RdInput {
  monthlyDeposit: number;
  annualRatePercent: number;
  tenureMonths: number;
  compoundingPerYear?: CompoundingFrequency;
}

export interface RdScheduleRow {
  periodLabel: string;
  cumulativeDeposited: number;
  interestEarned: number;
  balance: number;
}

export interface RdResult {
  monthlyDeposit: number;
  annualRatePercent: number;
  tenureMonths: number;
  compoundingPerYear: CompoundingFrequency;
  totalDeposited: number;
  maturityAmount: number;
  totalInterest: number;
  depositSharePercent: number;
  interestSharePercent: number;
  schedule: RdScheduleRow[];
}

export interface InterestInput {
  principal: number;
  annualRatePercent: number;
  tenureYears: number;
  compoundingPerYear?: CompoundingFrequency;
}

export interface InterestYearRow {
  year: number;
  simpleBalance: number;
  compoundBalance: number;
  simpleInterest: number;
  compoundInterest: number;
  compoundingAdvantage: number;
}

export interface InterestResult {
  principal: number;
  annualRatePercent: number;
  tenureYears: number;
  compoundingPerYear: CompoundingFrequency;
  simpleInterest: number;
  simpleMaturity: number;
  compoundInterest: number;
  compoundMaturity: number;
  compoundingAdvantage: number;
  yearlySchedule: InterestYearRow[];
}

const VALID_FREQUENCIES = new Set<number>([1, 2, 4, 12]);

function assertFrequency(freq: number): CompoundingFrequency {
  if (!VALID_FREQUENCIES.has(freq)) {
    throw new Error("Compounding frequency must be Monthly, Quarterly, Half-Yearly, or Yearly.");
  }
  return freq as CompoundingFrequency;
}

/**
 * Fixed Deposit (FD) calculator using standard Indian compounding convention
 * (quarterly compounding by default for scheduled commercial banks).
 */
export function calculateFd(input: FdInput): FdResult {
  const compoundingPerYear = assertFrequency(input.compoundingPerYear ?? 4);
  if (!Number.isFinite(input.principal) || input.principal < 1_000) {
    throw new Error("FD amount must be at least ₹1,000.");
  }
  if (input.principal > 10_00_00_000) {
    throw new Error("FD amount cannot exceed ₹10 Crore.");
  }
  if (!Number.isFinite(input.annualRatePercent) || input.annualRatePercent < 0) {
    throw new Error("Interest rate cannot be negative.");
  }
  if (input.annualRatePercent > 25) {
    throw new Error("FD interest rate cannot exceed 25% p.a.");
  }
  if (
    !Number.isFinite(input.tenureMonths) ||
    !Number.isInteger(input.tenureMonths) ||
    input.tenureMonths < 1 ||
    input.tenureMonths > 240
  ) {
    throw new Error("FD tenure must be between 1 and 240 months (20 years).");
  }

  const rate = input.annualRatePercent / 100;
  const totalYears = input.tenureMonths / 12;
  const rawMaturity =
    input.principal * Math.pow(1 + rate / compoundingPerYear, compoundingPerYear * totalYears);
  const maturityAmount = roundTo(rawMaturity, 0);
  const totalInterest = Math.max(0, maturityAmount - roundTo(input.principal, 0));

  const effectiveAnnualYieldPercent = roundTo(
    (Math.pow(1 + rate / compoundingPerYear, compoundingPerYear) - 1) * 100,
    2
  );

  const schedule: FdPeriodRow[] = [];
  const fullYears = Math.floor(input.tenureMonths / 12);
  let prevBalance = input.principal;

  for (let year = 1; year <= fullYears; year++) {
    const nextBalance =
      input.principal * Math.pow(1 + rate / compoundingPerYear, compoundingPerYear * year);
    schedule.push({
      periodLabel: `Year ${year}`,
      openingBalance: roundTo(prevBalance, 0),
      interestEarned: roundTo(nextBalance - prevBalance, 0),
      closingBalance: roundTo(nextBalance, 0),
    });
    prevBalance = nextBalance;
  }

  if (input.tenureMonths % 12 !== 0) {
    schedule.push({
      periodLabel: `${input.tenureMonths} Months`,
      openingBalance: roundTo(prevBalance, 0),
      interestEarned: roundTo(rawMaturity - prevBalance, 0),
      closingBalance: maturityAmount,
    });
  }

  const principalSharePercent =
    maturityAmount > 0 ? roundTo((input.principal / maturityAmount) * 100, 1) : 100;
  const interestSharePercent = roundTo(100 - principalSharePercent, 1);

  return {
    principal: roundTo(input.principal, 0),
    annualRatePercent: input.annualRatePercent,
    tenureMonths: input.tenureMonths,
    compoundingPerYear,
    maturityAmount,
    totalInterest,
    effectiveAnnualYieldPercent,
    principalSharePercent,
    interestSharePercent,
    schedule,
  };
}

/**
 * Recurring Deposit (RD) calculator matching Indian bank & Post Office
 * quarterly compounding on each monthly installment.
 */
export function calculateRd(input: RdInput): RdResult {
  const compoundingPerYear = assertFrequency(input.compoundingPerYear ?? 4);
  if (!Number.isFinite(input.monthlyDeposit) || input.monthlyDeposit < 100) {
    throw new Error("Monthly RD deposit must be at least ₹100.");
  }
  if (input.monthlyDeposit > 50_00_000) {
    throw new Error("Monthly RD deposit cannot exceed ₹50 Lakh.");
  }
  if (!Number.isFinite(input.annualRatePercent) || input.annualRatePercent < 0) {
    throw new Error("Interest rate cannot be negative.");
  }
  if (input.annualRatePercent > 25) {
    throw new Error("RD interest rate cannot exceed 25% p.a.");
  }
  if (
    !Number.isFinite(input.tenureMonths) ||
    !Number.isInteger(input.tenureMonths) ||
    input.tenureMonths < 3 ||
    input.tenureMonths > 120
  ) {
    throw new Error("RD tenure must be between 3 and 120 months (10 years).");
  }

  const rate = input.annualRatePercent / 100;
  const computeAtHorizon = (months: number) => {
    let total = 0;
    for (let remainingMonths = 1; remainingMonths <= months; remainingMonths++) {
      total +=
        input.monthlyDeposit *
        Math.pow(1 + rate / compoundingPerYear, (compoundingPerYear * remainingMonths) / 12);
    }
    return total;
  };

  const rawMaturity = computeAtHorizon(input.tenureMonths);
  const totalDeposited = roundTo(input.monthlyDeposit * input.tenureMonths, 0);
  const maturityAmount = roundTo(rawMaturity, 0);
  const totalInterest = Math.max(0, maturityAmount - totalDeposited);

  const schedule: RdScheduleRow[] = [];
  const stepMonths = input.tenureMonths <= 24 ? 3 : 12;
  for (let m = stepMonths; m < input.tenureMonths; m += stepMonths) {
    const deposited = roundTo(input.monthlyDeposit * m, 0);
    const bal = roundTo(computeAtHorizon(m), 0);
    schedule.push({
      periodLabel: m % 12 === 0 ? `Year ${m / 12}` : `${m} Months`,
      cumulativeDeposited: deposited,
      interestEarned: Math.max(0, bal - deposited),
      balance: bal,
    });
  }
  schedule.push({
    periodLabel:
      input.tenureMonths % 12 === 0
        ? `Year ${input.tenureMonths / 12}`
        : `${input.tenureMonths} Months`,
    cumulativeDeposited: totalDeposited,
    interestEarned: totalInterest,
    balance: maturityAmount,
  });

  const depositSharePercent =
    maturityAmount > 0 ? roundTo((totalDeposited / maturityAmount) * 100, 1) : 100;
  const interestSharePercent = roundTo(100 - depositSharePercent, 1);

  return {
    monthlyDeposit: roundTo(input.monthlyDeposit, 0),
    annualRatePercent: input.annualRatePercent,
    tenureMonths: input.tenureMonths,
    compoundingPerYear,
    totalDeposited,
    maturityAmount,
    totalInterest,
    depositSharePercent,
    interestSharePercent,
    schedule,
  };
}

/**
 * Computes both Simple Interest and Compound Interest for side-by-side comparison.
 */
export function calculateSimpleAndCompoundInterest(input: InterestInput): InterestResult {
  const compoundingPerYear = assertFrequency(input.compoundingPerYear ?? 1);
  if (!Number.isFinite(input.principal) || input.principal < 100) {
    throw new Error("Principal must be at least ₹100.");
  }
  if (input.principal > 50_00_00_000) {
    throw new Error("Principal cannot exceed ₹50 Crore.");
  }
  if (!Number.isFinite(input.annualRatePercent) || input.annualRatePercent < 0) {
    throw new Error("Interest rate cannot be negative.");
  }
  if (input.annualRatePercent > 50) {
    throw new Error("Interest rate cannot exceed 50% p.a.");
  }
  if (
    !Number.isFinite(input.tenureYears) ||
    !Number.isInteger(input.tenureYears) ||
    input.tenureYears < 1 ||
    input.tenureYears > 40
  ) {
    throw new Error("Time period must be a whole number between 1 and 40 years.");
  }

  const rate = input.annualRatePercent / 100;
  const yearlySchedule: InterestYearRow[] = [];

  for (let year = 1; year <= input.tenureYears; year++) {
    const simpleInt = input.principal * rate * year;
    const simpleBal = input.principal + simpleInt;

    const compoundBal =
      input.principal * Math.pow(1 + rate / compoundingPerYear, compoundingPerYear * year);
    const compoundInt = compoundBal - input.principal;

    yearlySchedule.push({
      year,
      simpleBalance: roundTo(simpleBal, 0),
      compoundBalance: roundTo(compoundBal, 0),
      simpleInterest: roundTo(simpleInt, 0),
      compoundInterest: roundTo(compoundInt, 0),
      compoundingAdvantage: roundTo(compoundInt - simpleInt, 0),
    });
  }

  const finalRow = yearlySchedule[yearlySchedule.length - 1];

  return {
    principal: roundTo(input.principal, 0),
    annualRatePercent: input.annualRatePercent,
    tenureYears: input.tenureYears,
    compoundingPerYear,
    simpleInterest: finalRow.simpleInterest,
    simpleMaturity: finalRow.simpleBalance,
    compoundInterest: finalRow.compoundInterest,
    compoundMaturity: finalRow.compoundBalance,
    compoundingAdvantage: finalRow.compoundingAdvantage,
    yearlySchedule,
  };
}
