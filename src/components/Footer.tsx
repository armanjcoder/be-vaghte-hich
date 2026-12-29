import { site } from "@/lib/site";
import LiveClock from "./LiveClock";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.png"
          alt={site.name}
          width={128}
          height={128}
          className={styles.logo}
        />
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

        <div className={styles.mapBlock}>
          <div className={styles.mapWrap}>
            <iframe
              src="https://www.google.com/maps?q=31.90543543384541,54.37106782570482&z=17&output=embed"
              title="موقعیت کافه «به وقت هیچ» روی Google Maps"
              className={styles.map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            className={styles.mapLink}
            href="https://www.google.com/maps?q=31.90543543384541,54.37106782570482"
            target="_blank"
            rel="noreferrer"
          >
            باز کردن در Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p className={styles.copy}>
          © {new Date().toLocaleDateString("fa-IR", { year: "numeric" })} — تمامی
          حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
