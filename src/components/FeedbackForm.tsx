"use client";

import { useState } from "react";
import RatingInput from "./RatingInput";
import styles from "./FeedbackForm.module.css";

const TYPES = ["نظر", "پیشنهاد", "انتقاد"] as const;

type Status = "idle" | "sending" | "success" | "error";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState<string>("نظر");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const endpoint =
        process.env.NEXT_PUBLIC_FEEDBACK_ENDPOINT || "/api/feedback";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, rating, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "خطایی رخ داد");
      }

      setStatus("success");
      setName("");
      setType("نظر");
      setRating(0);
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "ارسال نظر با خطا مواجه شد"
      );
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success}>
        <div className={styles.successStamp} aria-hidden="true">✓</div>
        <p className={styles.successTitle}>ثبت شد</p>
        <p>ممنون؛ یادداشتت رسید و خوانده می‌شود. قول دادیم بخوانیم.</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setStatus("idle")}
        >
          یکی دیگر هم بنویس
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.ticketHead}>
        <span className={styles.ticketTitle}>رسید مکث</span>
        <span className={styles.ticketNo}>N° ۰۰۰۱ · BE VAGHTE HICH</span>
      </div>

      <div className={styles.field}>
        <label htmlFor="name">اسمت (اختیاری)</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="هر اسمی که راحت‌تری باهاش"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label>این از کدوم قسمه؟</label>
        <div className={styles.typeRow}>
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.typeBtn} ${type === t ? styles.typeActive : ""}`}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.field}>
        <label>از ۱ تا ۱۰، چند می‌دی؟</label>
        <RatingInput value={rating} onChange={setRating} />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">متن یادداشت</label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="هر چی که دلت خواست بنویس…"
          rows={5}
          required
          className={styles.input}
        />
      </div>

      {status === "error" && <p className={styles.error}>{errorMsg}</p>}

      <button type="submit" className="btn" disabled={status === "sending"} style={{ justifyContent: "center" }}>
        {status === "sending" ? "در حال ثبت…" : "ثبت یادداشت"}
      </button>

      <div className={styles.barcode} aria-hidden="true" />
      <p className={styles.barcodeText}>THANK YOU FOR PAUSING</p>
    </form>
  );
}
