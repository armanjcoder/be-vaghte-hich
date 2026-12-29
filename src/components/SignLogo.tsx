import styles from "./SignLogo.module.css";

/**
 * بازسازی «استکان چای» — تصویرسازی هیرو (فقط دسکتاپ).
 * نسخهٔ تابلوی واقعی کافه در /images/logo.png است و در موبایل از هدر نمایش داده می‌شود.
 */
export default function SignLogo() {
  return (
    <div className={styles.signWrap}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-tea.webp"
        alt="تصویرسازی یک استکان چای داغ — کافه «به وقت هیچ»"
        className={styles.sign}
        width={700}
        height={933}
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
