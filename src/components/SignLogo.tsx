import styles from "./SignLogo.module.css";

/**
 * بازآفرینی SVGِ تابلوی واقعی کافه:
 * دایرهٔ نورانی سفید با قوس ساعت و نقطه، و «به وقت هیچ» با خط نستعلیق —
 * دقیقاً همان چیزی که بالای در نصب شده است.
 */
export default function SignLogo() {
  return (
    <div className={styles.signWrap} role="img" aria-label="تابلوی نورانی کافه — به وقت هیچ">
      {/* حلقهٔ چرخان بیرونی */}
      <svg viewBox="0 0 300 300" className={styles.ring} aria-hidden="true">
        <defs>
          <path id="signCirclePath" d="M150,150 m-132,0 a132,132 0 1,1 264,0 a132,132 0 1,1 -264,0" />
        </defs>
        <text fontSize="12.5" letterSpacing="4" fill="#b99263" fontFamily="Vazirmatn, sans-serif">
          <textPath href="#signCirclePath">
            BE VAGHTE HICH · CAFÉ · یزد · بافت تاریخی · BE VAGHTE HICH · CAFÉ · یزد · بافت تاریخی ·&#160;
          </textPath>
        </text>
      </svg>

      {/* خود تابلو */}
      <svg viewBox="0 0 300 300" className={styles.sign} aria-hidden="true">
        <defs>
          <radialGradient id="signFace" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="72%" stopColor="#eef0f5" />
            <stop offset="100%" stopColor="#c3c7d4" />
          </radialGradient>
        </defs>

        <circle cx="150" cy="150" r="112" fill="url(#signFace)" />

        {/* قوس ساعت */}
        <path d="M93 128 A 58 58 0 0 1 207 128" fill="none" stroke="#1f2647" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="99" y1="128" x2="112" y2="128" stroke="#1f2647" strokeWidth="5" strokeLinecap="round" />
        <line x1="113.5" y1="91.5" x2="122.6" y2="100.6" stroke="#1f2647" strokeWidth="5" strokeLinecap="round" />
        <line x1="150" y1="76" x2="150" y2="89" stroke="#1f2647" strokeWidth="5" strokeLinecap="round" />
        <line x1="186.5" y1="91.5" x2="177.4" y2="100.6" stroke="#1f2647" strokeWidth="5" strokeLinecap="round" />
        <line x1="201" y1="128" x2="188" y2="128" stroke="#1f2647" strokeWidth="5" strokeLinecap="round" />
        {/* نقطه */}
        <circle cx="150" cy="139" r="5.2" fill="#1f2647" />

        {/* نوشته به نستعلیق */}
        <text x="150" y="203" textAnchor="middle" fontSize="42" fill="#1f2647" fontFamily="'Gulzar','Vazirmatn',serif">به وقت</text>
        <text x="150" y="243" textAnchor="middle" fontSize="34" fill="#1f2647" fontFamily="'Gulzar','Vazirmatn',serif">هیچ</text>
      </svg>
    </div>
  );
}
