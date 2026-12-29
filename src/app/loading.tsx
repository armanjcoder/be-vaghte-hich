import styles from "./loading.module.css";

/**
 * صفحهٔ لودینگ ریشه — هنگام بارگذاری اولیه و ناوبری بین صفحه‌ها
 * «استکان چایِ» خطی با بخار متحرک + نام کافه
 */
export default function Loading() {
  return (
    <div className={styles.wrap} role="status" aria-label="در حال بارگذاری">
      <svg
        viewBox="0 0 120 132"
        width="116"
        height="128"
        className={styles.art}
        aria-hidden="true"
      >
        {/* بخار — سه خط منحنی با تاخیرهای متفاوت */}
        <path
          className={`${styles.steam} ${styles.s1}`}
          d="M48 34c-4-6 4-8 0-15"
          fill="none"
          stroke="#cfb183"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          className={`${styles.steam} ${styles.s2}`}
          d="M60 34c-4-6 4-8 0-15"
          fill="none"
          stroke="#cfb183"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          className={`${styles.steam} ${styles.s3}`}
          d="M72 34c-4-6 4-8 0-15"
          fill="none"
          stroke="#cfb183"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* لیوان (استکان) */}
        <path
          d="M42 60 q-4 36 18 36 q22 0 18-36 Z"
          fill="rgba(217,160,91,0.10)"
          stroke="#e6d9c6"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M42 60 h36" stroke="#e6d9c6" strokeWidth="2.4" strokeLinecap="round" />
        {/* نعلبکی */}
        <path d="M28 110 h64" stroke="#b99263" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M44 118 h32" stroke="#b99263" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </svg>
      <p className={styles.name}>به وقت هیچ</p>
      <p className={styles.tag}>مکث کن؛ دنیا صبر می‌کند</p>
      <span className={styles.srOnly}>در حال بارگذاری…</span>
    </div>
  );
}
