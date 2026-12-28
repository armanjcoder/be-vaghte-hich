"use client";

import { useState } from "react";
import styles from "./RatingInput.module.css";

/** ورودی امتیاز از ۱ تا ۱۰ */
export default function RatingInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className={styles.wrap} onMouseLeave={() => setHover(0)}>
      <div className={styles.buttons}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`امتیاز ${n}`}
            className={`${styles.btn} ${active >= n ? styles.active : ""}`}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
          >
            {n.toLocaleString("fa-IR")}
          </button>
        ))}
      </div>
      <span className={styles.label}>
        {value > 0
          ? `امتیاز شما: ${value.toLocaleString("fa-IR")} از ۱۰`
          : "از ۱ تا ۱۰ انتخاب کنید"}
      </span>
    </div>
  );
}
