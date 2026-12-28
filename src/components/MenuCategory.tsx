import type { MenuCategory as MenuCategoryType } from "@/lib/menu";
import MenuItemCard from "./MenuItemCard";
import styles from "./MenuCategory.module.css";

const toFa = (n: number) => n.toLocaleString("fa-IR");

/** بخش یک دسته منو — با شماره‌گذاری طاقی و خط تزیینی */
export default function MenuCategory({
  category,
  index,
}: {
  category: MenuCategoryType;
  index: number;
}) {
  return (
    <section id={category.id} className={styles.section}>
      <header className={styles.header}>
        <span className={styles.numBadge} aria-hidden="true">
          {toFa(index + 1)}
        </span>
        <div className={styles.headingWrap}>
          <h2 className={styles.title}>
            {category.icon && <span className={styles.icon}>{category.icon}</span>}
            {category.title}
          </h2>
          <span className={styles.count}>{toFa(category.items.length)} آیتم</span>
        </div>
        <span className={styles.rule} aria-hidden="true" />
      </header>

      <div className={styles.items}>
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
