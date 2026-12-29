import Link from "next/link";
import styles from "./page.module.css";

/**
 * صفحه رویدادهای کافه — فعلاً «به‌زودی»
 * بعداً: لیست رویدادها + ثبت‌نام و پرداخت (درگاه بانکی)
 */
export default function EventsPage() {
  return (
    <section className={styles.wrap}>
      <p className={styles.kicker}>رویدادهای کافه</p>
      <h1 className="page-title">به‌زودی</h1>
      <p className="page-subtitle">
        شب‌های شعرخوانی و گپ‌وگفت‌های کوچک کافه از همین صفحه اعلام می‌شود.
      </p>
      <p className={styles.note}>
        فعلاً نه رویدادی در تقویم است و نه ثبت‌نامی باز — ولی نگه داشته‌ایم.
      </p>
      <Link href="/menu" className="btn">
        منو رو ببین <span aria-hidden="true">←</span>
      </Link>
    </section>
  );
}
