/** قالب‌بندی اعداد و قیمت‌ها به فارسی */

/** تبدیل ارقام لاتین به فارسی — مثل "123" ← "۱۲۳" */
export function toFaDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** قالب‌بندی قیمت به تومان با اعداد فارسی — مثل 45000 ← "۴۵٬۰۰۰ تومان" */
export function formatPrice(price: number): string {
  return `${price.toLocaleString("fa-IR")} تومان`;
}
