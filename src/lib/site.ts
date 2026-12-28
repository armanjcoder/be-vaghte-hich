import siteData from "@/data/site.json";

/** اطلاعات عمومی سایت (نام کافه، معرفی، گالری) — ویرایش از src/data/site.json */

export interface GalleryImage {
  /** مسیر عکس — خالی = جای‌نگه‌دار نمایش داده می‌شود */
  image: string;
  caption: string;
}

export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  /** مثلاً: یزد · بافت تاریخی · حوالی مسجد جامع */
  location?: string;
  gallery: GalleryImage[];
}

export const site: SiteInfo = siteData as unknown as SiteInfo;
