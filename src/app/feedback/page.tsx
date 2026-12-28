import FeedbackForm from "@/components/FeedbackForm";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";

/** صفحه فرم نظرسنجی — «رسید مکث» */
export default function FeedbackPage() {
  return (
    <div className={styles.wrap}>
      <p className={styles.kicker}>نظرسنجی مشتریان</p>
      <h1 className="page-title">یادداشتی<br />برای ما بگذارید</h1>
      <p className="page-subtitle">
        هر چیز که بنویسی خوانده می‌شود؛
        قول نمی‌دهیم جواب بدهیم، قول می‌دهیم بخوانیم.
      </p>
      <Reveal delay={150}>
        <FeedbackForm />
      </Reveal>
    </div>
  );
}
