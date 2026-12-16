import { roundTo } from "@/lib/calculators/formatters";

export interface LoanEmiInput {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
}

export interface AmortizationYearRow {
  year: number;
  openingBalance: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  closingBalance: number;
}

export interface AmortizationMonthRow {
  month: number;
  openingBalance: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

export interface LoanEmiResult {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
  monthlyEmi: number;
  totalPayment: number;
  totalInterest: number;
  interestSharePercent: number;
  principalSharePercent: number;
  yearlySchedule: AmortizationYearRow[];
  monthlySchedule: AmortizationMonthRow[];
}

export interface CarLoanInput {
  vehiclePrice: number;
  downPayment: number;
  annualRatePercent: number;
  tenureYears: number;
}

export interface CarLoanResult extends LoanEmiResult {
  vehiclePrice: number;
  downPayment: number;
  totalOwnershipOutflow: number;
}

export function validateLoanEmiInput(input: LoanEmiInput): string | null {
  if (!Number.isFinite(input.principal) || input.principal <= 0) {
    return "Loan principal must be greater than ₹0.";
  }
  if (input.principal > 50_00_00_000) {
    return "Loan principal cannot exceed ₹50 Crore.";
  }
  if (!Number.isFinite(input.annualRatePercent) || input.annualRatePercent < 0) {
    return "Interest rate cannot be negative.";
  }
  if (input.annualRatePercent > 45) {
    return "Interest rate cannot exceed 45% p.a.";
  }
  if (
    !Number.isFinite(input.tenureMonths) ||
    !Number.isInteger(input.tenureMonths) ||
    input.tenureMonths < 1
  ) {
    return "Loan tenure must be at least 1 month.";
  }
  if (input.tenureMonths > 360) {
    return "Loan tenure cannot exceed 360 months (30 years).";
  }
  return null;
}

/**
 * Computes reducing-balance loan EMI and complete monthly & yearly amortization schedules.
 */
export function calculateLoanEmi(input: LoanEmiInput): LoanEmiResult {
  const error = validateLoanEmiInput(input);
  if (error) {
    throw new Error(error);
  }

  const { principal, annualRatePercent, tenureMonths } = input;
  const monthlyRate = annualRatePercent / 12 / 100;

  let rawEmi: number;
  if (monthlyRate === 0) {
    rawEmi = principal / tenureMonths;
  } else {
    const growth = Math.pow(1 + monthlyRate, tenureMonths);
    rawEmi = (principal * monthlyRate * growth) / (growth - 1);
  }

  const monthlySchedule: AmortizationMonthRow[] = [];
  const yearlySchedule: AmortizationYearRow[] = [];

  let balance = principal;
  let totalInterestExact = 0;
  let totalPaymentExact = 0;

  let yearOpening = principal;
  let yearPrincipal = 0;
  let yearInterest = 0;
  let yearTotal = 0;

  for (let month = 1; month <= tenureMonths; month++) {
    const openingBalance = balance;
    const interest = monthlyRate === 0 ? 0 : openingBalance * monthlyRate;

    let principalComponent = rawEmi - interest;
    let actualEmi = rawEmi;

    // Ensure final month settles remaining balance cleanly to ₹0.
    if (month === tenureMonths || principalComponent > openingBalance) {
      principalComponent = openingBalance;
      actualEmi = principalComponent + interest;
    }

    const closingBalance = Math.max(0, openingBalance - principalComponent);

    monthlySchedule.push({
      month,
      openingBalance: roundTo(openingBalance, 2),
      emi: roundTo(actualEmi, 2),
      principalPaid: roundTo(principalComponent, 2),
      interestPaid: roundTo(interest, 2),
      closingBalance: roundTo(closingBalance, 2),
    });

    totalInterestExact += interest;
    totalPaymentExact += actualEmi;

    yearPrincipal += principalComponent;
    yearInterest += interest;
    yearTotal += actualEmi;
    balance = closingBalance;

    if (month % 12 === 0 || month === tenureMonths) {
      yearlySchedule.push({
        year: Math.ceil(month / 12),
        openingBalance: roundTo(yearOpening, 2),
        principalPaid: roundTo(yearPrincipal, 2),
        interestPaid: roundTo(yearInterest, 2),
        totalPaid: roundTo(yearTotal, 2),
        closingBalance: roundTo(closingBalance, 2),
      });
      yearOpening = closingBalance;
      yearPrincipal = 0;
      yearInterest = 0;
      yearTotal = 0;
    }
  }

  const totalPayment = roundTo(totalPaymentExact, 0);
  const totalInterest = roundTo(totalInterestExact, 0);
  const interestSharePercent =
    totalPaymentExact > 0 ? roundTo((totalInterestExact / totalPaymentExact) * 100, 1) : 0;
  const principalSharePercent = roundTo(100 - interestSharePercent, 1);

  return {
    principal: roundTo(principal, 0),
    annualRatePercent,
    tenureMonths,
    monthlyEmi: roundTo(rawEmi, 0),
    totalPayment,
    totalInterest,
    interestSharePercent,
    principalSharePercent,
    yearlySchedule,
    monthlySchedule,
  };
}

export function calculateVehicleLoanEmi(
  input: CarLoanInput,
  options: { minPrice: number; maxPrice: number; maxTenureYears: number; label: string }
): CarLoanResult {
  if (!Number.isFinite(input.vehiclePrice) || input.vehiclePrice < options.minPrice) {
    throw new Error(
      `${options.label} on-road price must be at least ₹${options.minPrice.toLocaleString("en-IN")}.`
    );
  }
  if (input.vehiclePrice > options.maxPrice) {
    throw new Error(`${options.label} on-road price exceeds the supported limit.`);
  }
  if (!Number.isFinite(input.downPayment) || input.downPayment < 0) {
    throw new Error("Down payment cannot be negative.");
  }
  if (input.downPayment >= input.vehiclePrice) {
    throw new Error(
      `Down payment must be less than the ${options.label.toLowerCase()} on-road price.`
    );
  }
  if (
    !Number.isFinite(input.tenureYears) ||
    input.tenureYears < 1 ||
    input.tenureYears > options.maxTenureYears
  ) {
    throw new Error(
      `${options.label} loan tenure must be between 1 and ${options.maxTenureYears} years.`
    );
  }

  const principal = input.vehiclePrice - input.downPayment;
  const tenureMonths = Math.round(input.tenureYears * 12);
  const base = calculateLoanEmi({
    principal,
    annualRatePercent: input.annualRatePercent,
    tenureMonths,
  });

  return {
    ...base,
    vehiclePrice: roundTo(input.vehiclePrice, 0),
    downPayment: roundTo(input.downPayment, 0),
    totalOwnershipOutflow: roundTo(input.downPayment + base.totalPayment, 0),
  };
}

export function calculateCarLoanEmi(input: CarLoanInput): CarLoanResult {
  return calculateVehicleLoanEmi(input, {
    minPrice: 50_000,
    maxPrice: 10_00_00_000,
    maxTenureYears: 10,
    label: "Car",
  });
}

export function calculateBikeLoanEmi(input: CarLoanInput): CarLoanResult {
  return calculateVehicleLoanEmi(input, {
    minPrice: 20_000,
    maxPrice: 50_00_000,
    maxTenureYears: 5,
    label: "Bike",
  });
}
