/**
 * Narxni "14 990 000 so‘m" ko'rinishida formatlaydi.
 * toLocaleString o'rniga qo'lda yozilgan, chunki brauzerga bog'liq farqlarni yo'q qiladi.
 */
export function formatPrice(value: number): string {
  const digits = String(Math.round(value)).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    " ",
  );
  return `${digits} so‘m`;
}
