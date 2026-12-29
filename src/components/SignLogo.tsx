import styles from "./SignLogo.module.css";

/**
 * تابلوی واقعی کافه — همان لوگوی دم در.
 * نسخهٔ اصلی با اصلاح نقطهٔ «چ»ِ «هیچ» در public/images/logo.png
 */
export default function SignLogo() {
  return (
    <div className={styles.signWrap}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo.png"
        alt="تابلوی نورانی کافه «به وقت هیچ» — دم در"
        className={styles.sign}
        width={640}
        height={640}
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
