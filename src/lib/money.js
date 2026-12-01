/** Shared USD-first money formatting for the public site. */

export const DEFAULT_CURRENCY = "USD";

export function formatMoney(value, currency = DEFAULT_CURRENCY) {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return "Enquire for Price";
  }

  const code =
    typeof currency === "string" && /^[A-Za-z]{3}$/.test(currency)
      ? currency.toUpperCase()
      : DEFAULT_CURRENCY;

  return new Intl.NumberFormat(code === "USD" ? "en-US" : "en-IN", {
    style: "currency",
    currency: code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value));
}
