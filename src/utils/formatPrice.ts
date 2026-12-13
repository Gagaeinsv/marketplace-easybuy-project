/**
 * Formats a price value into a consistent Ukrainian Hryvnia string (`₴`) without `$`.
 * Safely falls back to `'0 ₴'` for null, undefined, empty, or non-numeric inputs.
 */
export function formatPriceUah(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined) {
    return '0 ₴';
  }

  const normalized =
    typeof amount === 'string'
      ? amount.trim().replace(/\s+/g, '').replace(',', '.')
      : amount;

  if (normalized === '') {
    return '0 ₴';
  }

  const numeric = Number(normalized);
  if (!Number.isFinite(numeric)) {
    return '0 ₴';
  }

  const safeValue = Object.is(numeric, -0) ? 0 : numeric;
  const formatted = Number.isInteger(safeValue)
    ? String(safeValue)
    : safeValue.toFixed(2);

  return `${formatted} ₴`;
}
