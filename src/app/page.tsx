import Link from "next/link";
import { site } from "@/lib/site";
import { getCategories } from "@/lib/menu";
import Reveal from "@/components/Reveal";
import SignLogo from "@/components/SignLogo";
import styles from "./page.module.css";

/**
 * صفحه اصلی — «شب‌های مکث» (موبایل‌محور)
 * عکس‌های واقعی کافه — بافت تاریخی یزد.
 */

export default function HomePage() {
  const ticker = getCategories().flatMap((c) => c.items.slice(0, 3).map((i) => i.name));

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>
            <span className={styles.kickerDot} /> برای کسانی که عجله ندارند
          </p>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroLine1}>به وقتِ</span>
            <span className={styles.heroLine2}>هیچ</span>
          </h1>
          <p className={styles.heroTagline}>{site.tagline}</p>
          <div className={styles.cta}>
            <Link href="/menu" className="btn">
              منو را ببین
              <span aria-hidden="true">←</span>
            </Link>
            <Link href="/feedback" className="btn btn-secondary">
              یک یادداشت بگذار
            </Link>
          </div>
          {site.location && <p className={styles.heroLocation}>— {site.location}</p>}
        </div>

        <div className={styles.heroArt}>
          <SignLogo />
          <p className={styles.heroCaption}>همان تابلوی بالای در کافه</p>
        </div>
      </section>

      {/* ═══ تَیکِر ═══ */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[...ticker, ...ticker].map((name, i) => (
            <span key={i} className={styles.tickerItem}>
              {name} <i className={styles.tickerStar}>✦</i>
            </span>
          ))}
        </div>
      </div>

      {/* ═══ بیانیهٔ کافه ═══ */}
      <Reveal as="section" className={styles.manifesto}>
        <span className={styles.quoteMark} aria-hidden="true">«</span>
        <p className={styles.manifestoQuote}>
          از دی که گذشت، هیچ از او یاد مکن؛
          <br />
          فردا که نیامده‌ست، فریاد مکن.
        </p>
        <p className={styles.manifestoText}>
          «به وقت هیچ» یعنی همین‌حالا؛ نه حسرت دیروز و نه استرس فردا.
          چای که داغ است بنوش، قهوه که رسید بخور — و اگر اصلاً هیچ‌کاری
          نکردی، کسی نگاهت نمی‌کند.
        </p>
        <p className={styles.manifestoAuthor}>— خیام، رباعیات</p>
      </Reveal>

      {/* ═══ سه ستون تجربه ═══ */}
      <section className={styles.pillars}>
        {[
          { n: "۰۱", title: "قهوه، درست‌حسابی", text: "دانهٔ تازه‌رسترشده و عصاره‌گیریِ بی‌عجله؛ از اسپرسو تا قهوهٔ دمی، بدون ادا." },
          { n: "۰۲", title: "جایی برای چند دقیقه هیچی", text: "نور فانوس‌ها، فرشِ کهنه و صندلی‌هایی که برای ماندن ساخته شده‌اند، نه برای بلند شدن." },
          { n: "۰۳", title: "بافت قدیم یزد", text: "در دل کوچه‌های کاهگلی مسجد جامع؛ جایی که بادگیرها هنوز نفس می‌کشند و دیوارها قصه دارند." },
        ].map((p, i) => (
          <Reveal key={p.n} delay={i * 130} className={styles.pillar}>
            <span className={styles.pillarNum}>{p.n}</span>
            <h3 className={styles.pillarTitle}>{p.title}</h3>
            <p className={styles.pillarText}>{p.text}</p>
          </Reveal>
        ))}
      </section>

      {/* ═══ گالری — قاب‌های طاقی با عکس‌های واقعی ═══ */}
      <section>
        <div className={styles.galleryHead}>
          <h2 className={styles.sectionTitle}>گوشه‌هایی از کافه</h2>
          <p className={styles.sectionSub}>عکس‌های واقعی از کوچه و درِ کافه؛ عکس‌های داخل به‌زودی.</p>
        </div>
        <div className={styles.gallery}>
          {site.gallery.map((g, i) => (
            <Reveal key={i} delay={i * 110} as="figure" className={styles.archCard}>
              <div className={styles.archFrame}>
                {g.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={g.image} alt={g.caption} className={styles.archImg} loading="lazy" />
                ) : (
                  <div className={styles.archPlaceholder}>
                    <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="6" y="14" width="52" height="38" rx="4" />
                      <circle cx="24" cy="29" r="5" />
                      <path d="M10 46 l14 -12 10 9 12 -14 12 12" />
                    </svg>
                    <span>به‌زودی</span>
                  </div>
                )}
              </div>
              <figcaption className={styles.archCaption}>{g.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══ دعوت پایانی ═══ */}
      <Reveal as="section" className={styles.finalCta}>
        <p className={styles.finalSmall}>دلت که گرفت، بیا</p>
        <h2 className={styles.finalTitle}>یک فنجان،<br />بدون هیچ دلیلی</h2>
        <Link href="/menu" className="btn">
          منو را ببین <span aria-hidden="true">←</span>
        </Link>
      </Reveal>
    </>
  );
}
