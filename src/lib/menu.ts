import menuData from "@/data/menu.json";

/**
 * تایپ‌های منو — مطابق مدل داده تعریف‌شده در SPEC.md (بخش ۴)
 * برای ویرایش منو فقط فایل src/data/menu.json را تغییر دهید.
 */

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  /** قیمت به تومان */
  price: number;
  /** مسیر عکس (اختیاری) — مثل "/images/menu/espresso.jpg" */
  image?: string;
  /** false = ناموجود */
  available: boolean;
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  title: string;
  icon?: string;
  items: MenuItem[];
}

export interface MenuData {
  categories: MenuCategory[];
}

const menu = menuData as unknown as MenuData;

export function getCategories(): MenuCategory[] {
  return menu.categories;
}

export function getCategory(id: string): MenuCategory | undefined {
  return menu.categories.find((c) => c.id === id);
}

export function getAllItems(): MenuItem[] {
  return menu.categories.flatMap((c) => c.items);
}
