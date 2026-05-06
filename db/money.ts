/**
 * Amounts in SQLite are stored as integers in **fractional units (subunits)** — e.g. cents, pence, paise.
 * The **main currency unit** is the primary unit of account (dollar, rupee, pound, yen).
 * Typically 100 subunits = 1 main unit (e.g. JPY uses 1 subunit per yen).
 *
 * UI: enter and show **main units**; persist with {@link mainUnitAmountToSubunits}.
 * Format stored integers with {@link formatSubunitsAsCurrency}.
 */

/** How many subunits comprise one main unit (100 for USD/EUR/GBP/INR; 1 for JPY). */
export const DEFAULT_SUBUNITS_PER_MAIN_UNIT = 100;

/** Default `Intl` display; set at app startup if needed. */
export const defaultCurrencyDisplay: { locale: string; currency: string } = {
  locale: "en-US",
  currency: "USD",
};

export type CurrencyFormatOptions = {
  locale?: string;
  currency?: string;
  subunitsPerMainUnit?: number;
};

export type CurrencyParseOptions = {
  subunitsPerMainUnit?: number;
  /**
   * `"."` — decimal point, commas treated as grouping (removed).
   * `","` — decimal comma, dots treated as grouping (removed).
   */
  decimalSeparator?: "." | ",";
};

export function mainUnitAmountToSubunits(
  amountInMainUnits: number,
  subunitsPerMainUnit: number = DEFAULT_SUBUNITS_PER_MAIN_UNIT,
): number {
  if (!Number.isFinite(amountInMainUnits)) {
    throw new Error("Amount must be a finite number");
  }
  return Math.round(amountInMainUnits * subunitsPerMainUnit);
}

export function subunitsToMainUnitAmount(
  amountInSubunits: number,
  subunitsPerMainUnit: number = DEFAULT_SUBUNITS_PER_MAIN_UNIT,
): number {
  return amountInSubunits / subunitsPerMainUnit;
}

export function formatSubunitsAsCurrency(
  amountInSubunits: number,
  options: CurrencyFormatOptions = {},
): string {
  const locale = options.locale ?? defaultCurrencyDisplay.locale;
  const currency = options.currency ?? defaultCurrencyDisplay.currency;
  const subunitsPerMainUnit =
    options.subunitsPerMainUnit ?? DEFAULT_SUBUNITS_PER_MAIN_UNIT;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(subunitsToMainUnitAmount(amountInSubunits, subunitsPerMainUnit));
}

/**
 * Parse a string expressed in **main units** into an integer subunit count for storage.
 * Strips Unicode currency symbols (`\p{Sc}`), whitespace, and quotes.
 */
export function parseMainUnitStringToSubunits(
  value: string,
  options: CurrencyParseOptions = {},
): number | null {
  const subunitsPerMainUnit =
    options.subunitsPerMainUnit ?? DEFAULT_SUBUNITS_PER_MAIN_UNIT;
  const dec = options.decimalSeparator ?? ".";

  let s = value
    .trim()
    .replaceAll('"', "")
    .replace(/\p{Sc}/gu, "")
    .replace(/[\s\u00A0]/g, "");

  if (dec === ",") {
    s = s.replaceAll(".", "").replace(",", ".");
  } else {
    s = s.replaceAll(",", "");
  }

  if (s === "") return null;
  const n = Number.parseFloat(s);
  if (Number.isNaN(n)) return null;
  return mainUnitAmountToSubunits(n, subunitsPerMainUnit);
}
