import styles from "./loading.module.css";

/**
 * لودینگ منو — اسکلتون چیپ‌ها و ردیف‌های آیتم (هماهنگ با تم)
 * وقتی کاربر از صفحه‌ای دیگر به منو می‌رود و داده هنوز حاضر نیست نمایش داده می‌شود
 */
export default function MenuLoading() {
  return (
    <div className={styles.wrap} role="status" aria-label="در حال بارگذاری منو">
      {/* ردیف چیپ‌های دسته‌ها */}
      <div className={styles.chips} aria-hidden="true">
        {[92, 118, 104, 132, 96, 124].map((w, i) => (
          <span key={i} className={styles.chip} style={{ width: w }} />
        ))}
      </div>

      {/* آیتم‌های اسکلتی */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={styles.row} aria-hidden="true">
          <span className={styles.nameBar} style={{ width: [168, 142, 190, 120, 154, 176][i] }} />
          <span className={styles.leader} />
          <span className={styles.priceBar} style={{ width: 72 }} />
        </div>
      ))}
      <span className={styles.srOnly}>در حال بارگذاری منو…</span>
    </div>
  );
}
