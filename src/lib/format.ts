export function formatPKR(amount: number): string {
  return "Rs " + new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(amount);
}
