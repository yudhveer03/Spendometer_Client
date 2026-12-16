import { roundTo } from "@/lib/calculators/formatters";

export interface SipInput {
  monthlyInvestment: number;
  annualReturnPercent: number;
  tenureYears: number;
  annualStepUpPercent?: number;
}

export interface SipYearRow {
  year: number;
  monthlySip: number;
  yearlyInvested: number;
  cumulativeInvested: number;
  estimatedValue: number;
  wealthGained: number;
}

export interface SipResult {
  monthlyInvestment: number;
  annualReturnPercent: number;
  tenureYears: number;
  annualStepUpPercent: number;
  totalInvested: number;
  estimatedValue: number;
  wealthGained: number;
  investedSharePercent: number;
  gainSharePercent: number;
  yearlySchedule: SipYearRow[];
}

export function validateSipInput(input: SipInput): string | null {
  if (!Number.isFinite(input.monthlyInvestment) || input.monthlyInvestment < 100) {
    return "Monthly SIP amount must be at least ₹100.";
  }
  if (input.monthlyInvestment > 1_00_00_000) {
    return "Monthly SIP amount cannot exceed ₹1 Crore.";
  }
  if (!Number.isFinite(input.annualReturnPercent) || input.annualReturnPercent < 0) {
    return "Expected annual return cannot be negative.";
  }
  if (input.annualReturnPercent > 35) {
    return "Expected annual return cannot exceed 35% p.a.";
  }
  if (
    !Number.isFinite(input.tenureYears) ||
    !Number.isInteger(input.tenureYears) ||
    input.tenureYears < 1 ||
    input.tenureYears > 40
  ) {
    return "Investment tenure must be a whole number between 1 and 40 years.";
  }
  const stepUp = input.annualStepUpPercent ?? 0;
  if (!Number.isFinite(stepUp) || stepUp < 0 || stepUp > 50) {
    return "Annual step-up must be between 0% and 50%.";
  }
  return null;
}

/**
 * Calculates SIP future value using beginning-of-month investment convention
 * (standard Indian mutual fund SIP formula) with optional annual step-up.
 */
export function calculateSip(input: SipInput): SipResult {
  const error = validateSipInput(input);
  if (error) {
    throw new Error(error);
  }

  const annualStepUpPercent = input.annualStepUpPercent ?? 0;
  const monthlyRate = input.annualReturnPercent / 12 / 100;
  const yearlySchedule: SipYearRow[] = [];

  let corpus = 0;
  let cumulativeInvested = 0;
  let currentMonthlySip = input.monthlyInvestment;

  for (let year = 1; year <= input.tenureYears; year++) {
    let yearlyInvested = 0;

    for (let m = 1; m <= 12; m++) {
      corpus = (corpus + currentMonthlySip) * (1 + monthlyRate);
      cumulativeInvested += currentMonthlySip;
      yearlyInvested += currentMonthlySip;
    }

    const roundedCorpus = roundTo(corpus, 0);
    const roundedInvested = roundTo(cumulativeInvested, 0);

    yearlySchedule.push({
      year,
      monthlySip: roundTo(currentMonthlySip, 0),
      yearlyInvested: roundTo(yearlyInvested, 0),
      cumulativeInvested: roundedInvested,
      estimatedValue: roundedCorpus,
      wealthGained: Math.max(0, roundedCorpus - roundedInvested),
    });

    if (annualStepUpPercent > 0) {
      currentMonthlySip = currentMonthlySip * (1 + annualStepUpPercent / 100);
    }
  }

  const totalInvested = roundTo(cumulativeInvested, 0);
  const estimatedValue = roundTo(corpus, 0);
  const wealthGained = Math.max(0, estimatedValue - totalInvested);

  const investedSharePercent =
    estimatedValue > 0 ? roundTo((totalInvested / estimatedValue) * 100, 1) : 100;
  const gainSharePercent = roundTo(100 - investedSharePercent, 1);

  return {
    monthlyInvestment: roundTo(input.monthlyInvestment, 0),
    annualReturnPercent: input.annualReturnPercent,
    tenureYears: input.tenureYears,
    annualStepUpPercent,
    totalInvested,
    estimatedValue,
    wealthGained,
    investedSharePercent,
    gainSharePercent,
    yearlySchedule,
  };
}
