import styles from "./SignLogo.module.css";

/**
 * بازسازی «فنجان قهوه در طاق ایرانی» — تصویرسازی هیرو (فقط دسکتاپ).
 * نسخهٔ تابلوی واقعی کافه در /images/logo.png است و در موبایل از هدر نمایش داده می‌شود.
 */
export default function SignLogo() {
  return (
    <div className={styles.signWrap}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-coffee-arch.webp"
        alt="تصویرسازی یک فنجان قهوهٔ داغ در طاق ایرانی — کافه «به وقت هیچ»"
        className={styles.sign}
        width={700}
        height={933}
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
