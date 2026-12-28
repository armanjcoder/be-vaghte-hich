"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import styles from "./Header.module.css";

/** آرم طاقی «به وقت هیچ» — طاق ایرانی + فنجان و نور */
function ArchLogo() {
  return (
    <svg viewBox="0 0 48 56" width="34" height="40" aria-hidden="true" className={styles.logoMark}>
      <path
        d="M4 52 V26 C4 12 12 4 24 4 C36 4 44 12 44 26 V52"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="20" r="5" fill="currentColor" opacity="0.35" />
      <path
        d="M15 34 h18 v4 a9 9 0 0 1 -18 0 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path d="M33 35.5 a4.5 4.5 0 0 1 0 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const links = [
    { href: "/", label: "خانه" },
    { href: "/menu", label: "منو" },
    { href: "/feedback", label: "نظرسنجی" },
  ];

  return (
    <header className={styles.header}>
      {/* نوار پیشرفت اسکرول */}
      <div
        className={styles.scrollProgress}
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="به وقت هیچ — خانه">
          <span className={styles.logoBadge}>
            <ArchLogo />
          </span>
          <span className={styles.brandText}>
            <span className={styles.logo}>{site.name}</span>
            <span className={styles.logoSub}>یزد · بافت تاریخی</span>
          </span>
        </Link>
        <nav className={styles.nav} aria-label="ناوبری اصلی">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={active ? styles.navActive : undefined}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
