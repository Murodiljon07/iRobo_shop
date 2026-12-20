/**
 * Chegirma foizini hisoblaydi.
 * Chegirma yo'q bo'lsa (oldPrice yo'q yoki arzon bo'lsa) null qaytaradi.
 */
export function calcDiscount(
  oldPrice: number | undefined,
  price: number,
): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
