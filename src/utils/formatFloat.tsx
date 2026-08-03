export function formatFloat(rawValue: string, isPercentage?: boolean): string {
  const cleaned = rawValue.replace(/\D/g, "");

  const numericValue = parseInt(cleaned || "0", 10) / 100;

  const limitedValue = isPercentage
    ? Math.min(numericValue, 100)
    : numericValue;

  return limitedValue.toFixed(2);
}
