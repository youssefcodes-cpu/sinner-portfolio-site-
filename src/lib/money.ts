/**
 * Brand currency formatting utility.
 * Rule: Price format is always: "$ 39.00 USD" (space after $, currency at the end).
 * Money math is computed in integer cents to prevent floating point inaccuracies.
 */

export function formatCents(cents: number): string {
  const isNegative = cents < 0;
  const absCents = Math.abs(cents);
  const dollars = (absCents / 100).toFixed(2);
  const sign = isNegative ? '-' : '';
  return `${sign}$ ${dollars} USD`;
}

export function dollarsToCents(dollars: number): number {
  return Math.round(dollars * 100);
}
