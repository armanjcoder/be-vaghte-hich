import { getCategories } from "@/lib/menu";
import MenuCategory from "@/components/MenuCategory";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

/**
 * صفحه منوی آنلاین — «منوی چاپی کافه»
 * کاملاً داده‌محور: دسته‌ها و آیتم‌ها از src/data/menu.json خوانده می‌شوند.
 */
export default function MenuPage() {
  const categories = getCategories();

  return (
    <>
      <header className={styles.menuHero}>
        <p className={styles.menuKicker}>منوی کافه</p>
        <h1 className="page-title">ببین چه<br />داریم</h1>
        <p className="page-subtitle">
          قیمت‌ها به تومان است؛ اگر دنبال چیزی هستی که تو منو نیست،
          بپرس — گاهی در آشپزخانه اتفاقاتی می‌افتد.
        </p>
      </header>

      <nav className={`${styles.quickNav} quick-nav-scroll`} aria-label="دسته‌های منو">
        {categories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className={styles.chip}>
            {c.icon && <span aria-hidden="true">{c.icon}</span>} {c.title}
          </a>
        ))}
      </nav>

      {categories.map((category, i) => (
        <Reveal key={category.id} delay={0}>
          <MenuCategory category={category} index={i} />
        </Reveal>
      ))}
    </>
  );
}
