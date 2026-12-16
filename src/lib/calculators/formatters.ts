/**
 * Pure formatting and numeric helpers tailored for Indian currency (₹)
 * and lakh/crore grouping.
 */

export interface FormatInrOptions {
  decimals?: number;
}

export interface FormatInrCompactOptions {
  decimals?: number;
  shortUnit?: boolean;
}

/**
 * Formats a finite number into Indian Rupee notation (e.g. ₹12,34,567).
 * Falls back to ₹0 if the input is non-finite.
 */
export function formatINR(amount: number, options: FormatInrOptions = {}): string {
  const decimals = Math.max(0, Math.min(4, options.decimals ?? 0));
  if (!Number.isFinite(amount)) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(0);
  }

  const factor = 10 ** decimals;
  const rounded = Math.round(amount * factor) / factor;
  const normalized = Object.is(rounded, -0) || rounded === 0 ? 0 : rounded;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(normalized);
}

/**
 * Formats a plain number with Indian comma grouping (xx,xx,xxx).
 */
export function formatIndianNumber(value: number, decimals = 0): string {
  const safeDecimals = Math.max(0, Math.min(4, decimals));
  if (!Number.isFinite(value)) {
    return "0";
  }

  const factor = 10 ** safeDecimals;
  const rounded = Math.round(value * factor) / factor;
  const normalized = Object.is(rounded, -0) || rounded === 0 ? 0 : rounded;

  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
  }).format(normalized);
}

/**
 * Formats larger Rupee amounts into Lakh / Crore notation for quick readability.
 * Examples:
 * - 1,45,00,000 -> "₹1.45 Crore" (or "₹1.45 Cr" with shortUnit)
 * - 12,50,000   -> "₹12.50 Lakh" (or "₹12.50 L" with shortUnit)
 * - 45,000      -> "₹45,000"
 */
export function formatINRCompact(amount: number, options: FormatInrCompactOptions = {}): string {
  if (!Number.isFinite(amount)) {
    return "₹0";
  }

  const decimals = Math.max(0, Math.min(2, options.decimals ?? 2));
  const shortUnit = options.shortUnit ?? false;
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  if (abs >= 1_00_00_000) {
    const crores = abs / 1_00_00_000;
    const unit = shortUnit ? "Cr" : "Crore";
    return `${sign}₹${crores.toFixed(decimals)} ${unit}`;
  }

  if (abs >= 1_00_000) {
    const lakhs = abs / 1_00_000;
    const unit = shortUnit ? "L" : "Lakh";
    return `${sign}₹${lakhs.toFixed(decimals)} ${unit}`;
  }

  return formatINR(amount, { decimals: 0 });
}

export function roundTo(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) return 0;
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}
