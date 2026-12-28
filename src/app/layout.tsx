import type { Metadata, Viewport } from "next";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "@fontsource/vazirmatn/900.css";
import "@fontsource/gulzar";
import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileTabBar from "@/components/MobileTabBar";
import BackToTop from "@/components/BackToTop";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `کافه ${site.name} — یزد، بافت تاریخی`,
  description: `مکث کن؛ دنیا صبر می‌کند — کافه «${site.name}» در بافت تاریخی یزد. منوی آنلاین و نظرسنجی مهمانان.`,
};

export const viewport: Viewport = {
  themeColor: "#1b130d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        <main className="container">{children}</main>
        <Footer />
        <MobileTabBar />
        <BackToTop />
      </body>
    </html>
  );
}
