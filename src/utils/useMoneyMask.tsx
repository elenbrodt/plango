export default function UseMoneyMask(
  value?: number | null | undefined,
): string {
  if (value == null) return "";

  const numericValue = Number(value);

  if (Number.isNaN(numericValue)) return "";

  return (
    "R$ " +
    numericValue
      .toFixed(2)
      .replace(".", ",")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  );
}
