"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import styles from "./Header.module.css";

/** سربرگ «به وقت هیچ» — لوگوی تابلو + نام که هنگام اسکرول فید می‌شود */
export default function Header() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [showBrand, setShowBrand] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
      // نام کافه وقتی ظاهر شود که متن هیرو از زیر هدر رد شده باشد
      // (تقریباً وقتی دکمه‌های هیرو به بالای صفحه می‌رسند)
      const cta = document.getElementById("hero-cta");
      const threshold = cta
        ? cta.offsetTop - 88
        : window.innerHeight * 0.45;
      setShowBrand(doc.scrollTop > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const links = [
    { href: "/", label: "خانه" },
    { href: "/menu", label: "منو" },
    { href: "/events", label: "رویدادها" },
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
          <span
            className={`${styles.brandText} ${showBrand ? styles.brandVisible : ""}`}
            aria-hidden={!showBrand}
          >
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
