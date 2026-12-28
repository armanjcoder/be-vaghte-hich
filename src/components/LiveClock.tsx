"use client";

import { useEffect, useState } from "react";
import styles from "./LiveClock.module.css";

/** ساعت زندهٔ کافه — برای حس زنده‌بودن صفحه */
export default function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const text = now
    ? now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "--:--:--";

  return (
    <span className={styles.liveClock} aria-live="off">
      <span className={styles.dot} aria-hidden="true" />
      ساعت کافه: {text}
    </span>
  );
}
