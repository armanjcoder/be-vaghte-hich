"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./MobileTabBar.module.css";

/**
 * نوار پایین موبایل — حس اپلیکیشن برای ۹۹٪ کاربران موبایلی
 * فقط در نمایشگرهای کوچک دیده می‌شود (دسکتاپ ناوبری بالایی دارد).
 */
const TABS = [
  {
    href: "/",
    label: "خانه",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11 L12 4 L20 11" />
        <path d="M6.5 10 V20 H17.5 V10" />
      </svg>
    ),
  },
  {
    href: "/menu",
    label: "منو",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4 h11 a2 2 0 0 1 2 2 v14 a1 1 0 0 1 -1.4 0.9 L14 19 a1 1 0 0 0 -1.2 0 L10.4 21 a1 1 0 0 1 -1.2 0 L6.4 19.4 A1 1 0 0 0 5 20 Z" />
        <path d="M9 9 h6 M9 13 h4" />
      </svg>
    ),
  },
  {
    href: "/events",
    label: "رویدادها",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="6" width="16" height="15" rx="3" />
        <path d="M8.5 3.5 V7 M15.5 3.5 V7 M4 10 h16" />
      </svg>
    ),
  },
  {
    href: "/feedback",
    label: "یادداشت",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6 h16 v12 h-9 l-5 4 v-4 H4 Z" />
      </svg>
    ),
  },
];

export default function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav className={styles.tabBar} aria-label="ناوبری موبایل">
      {TABS.map((tab) => {
        const active =
          tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`${styles.tab} ${active ? styles.tabActive : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <span className={styles.icon}>{tab.icon}</span>
            <span className={styles.label}>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
