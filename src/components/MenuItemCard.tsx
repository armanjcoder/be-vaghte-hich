import type { MenuItem } from "@/lib/menu";
import { formatPrice } from "@/lib/format";
import styles from "./MenuItemCard.module.css";

/**
 * آیتم منو — سبک «منوی چاپی کافه»:
 * نام ........ قیمت با خط نقطه‌چین؛ بدون کارت.
 * داده‌ها از menu.json می‌آیند؛ فقط ظاهر اینجا تعریف می‌شود.
 */
export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article
      className={`${styles.item} ${!item.available ? styles.unavailable : ""}`}
    >
      <div className={styles.line}>
        <h3 className={styles.name}>{item.name}</h3>
        <span className={styles.leader} aria-hidden="true" />
        <span className={styles.price}>{formatPrice(item.price)}</span>
      </div>

      {item.description && <p className={styles.desc}>{item.description}</p>}

      <div className={styles.metaRow}>
        {item.tags?.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
        {!item.available && <span className={styles.unavailableStamp}>ناموجود</span>}
      </div>
    </article>
  );
}
