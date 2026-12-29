"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import styles from "./Header.module.css";

/** آرم طاقی «به وقت هیچ» — طاق ایرانی + فنجان و نور */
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt=""
            width={44}
            height={44}
            className={styles.logoImg}
          />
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
