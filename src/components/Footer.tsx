import { site } from "@/lib/site";
import LiveClock from "./LiveClock";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.archRow} aria-hidden="true">
          <span className={styles.archLine} />
          <span className={styles.star}>✦</span>
          <span className={styles.archLine} />
        </div>

        <p className={styles.wordmark}>{site.name}</p>
        {site.location && <p className={styles.location}>{site.location}</p>}

        <p className={styles.poem}>
          «از دی که گذشت هیچ از او یاد مکن —
          <br />
          فردا که نیامده‌ست، فریاد مکن»
        </p>
        <p className={styles.poemAuthor}>— خیام</p>

        <div className={styles.metaRow}>
          <LiveClock />
        </div>

        <p className={styles.copy}>
          © {new Date().toLocaleDateString("fa-IR", { year: "numeric" })} — تمامی
          حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
