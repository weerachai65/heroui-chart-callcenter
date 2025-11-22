export function formatNumber(value: number | null | undefined): string {
  if (value == null) return "";
  return value.toLocaleString("th-TH");
}

export function formatPercent(value: number | null | undefined, decimals = 2): string {
  if (value == null) return "";
  return `${value.toFixed(decimals)}%`;
}

export function formatCurrency(value: number, currency = "THB"): string {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency,
  }).format(value);
}

export function formatMinutes(minutes: number): string {
  return `${formatNumber(minutes)} นาที`;
}
