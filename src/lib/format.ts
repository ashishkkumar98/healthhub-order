export function formatINR(n: number): string {
  const isWhole = Math.round(n * 100) % 100 === 0;
  return (
    "₹" +
    n.toLocaleString("en-IN", {
      minimumFractionDigits: isWhole ? 0 : 2,
      maximumFractionDigits: 2,
    })
  );
}
