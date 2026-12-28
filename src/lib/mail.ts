import nodemailer from "nodemailer";

export interface FeedbackRecord {
  id: number;
  name: string | null;
  rating: number;
  type: string;
  message: string;
  createdAt: Date;
}

/**
 * ارسال ایمیل نظر مشتری به صاحب کافه.
 * اگر SMTP در .env تنظیم نشده باشد، فقط هشدار می‌دهد و خطا نمی‌دهد
 * (نظر در دیتابیس ذخیره شده است).
 */
export async function sendFeedbackEmail(feedback: FeedbackRecord): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } =
    process.env;

  if (!SMTP_HOST || !MAIL_TO) {
    console.warn(
      "[mail] SMTP تنظیم نشده است — ایمیل ارسال نشد (نظر در دیتابیس ذخیره شد)."
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    auth: SMTP_USER
      ? { user: SMTP_USER, pass: SMTP_PASS }
      : undefined,
  });

  const subject = `نظر جدید در سایت کافه — امتیاز ${feedback.rating} از ۱۰ (${feedback.type})`;
  const text = [
    `نوع: ${feedback.type}`,
    `امتیاز: ${feedback.rating} از ۱۰`,
    `نام: ${feedback.name ?? "—"}`,
    `زمان: ${feedback.createdAt.toLocaleString("fa-IR")}`,
    "",
    feedback.message,
  ].join("\n");

  await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: MAIL_TO,
    subject,
    text,
  });
}
