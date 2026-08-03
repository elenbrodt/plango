export default function UsePercentageMask(value: string): string {
  if (!value || value.replace(/\D/g, "") === "") return "";

  const digits = value.replace(/\D/g, "").replace(".", ",");

  const number = parseFloat(digits) / 100;
  const formatted = number.toFixed(2).replace(".", ",");

  if (number > 100.0) {
    return "100,00";
  }
  return formatted;
}
