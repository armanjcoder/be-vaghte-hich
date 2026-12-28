import { NextRequest, NextResponse } from "next/server";
import { insertFeedback } from "@/lib/db";
import { sendFeedbackEmail } from "@/lib/mail";

const VALID_TYPES = ["نظر", "پیشنهاد", "انتقاد"];

/**
 * POST /api/feedback
 * جریان: اعتبارسنجی ← ذخیره در دیتابیس ← ارسال ایمیل به صاحب کافه
 */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "بدنه درخواست نامعتبر است" }, { status: 400 });
  }

  const { name, rating, type, message } = body as {
    name?: unknown;
    rating?: unknown;
    type?: unknown;
    message?: unknown;
  };

  if (typeof rating !== "number" || rating < 1 || rating > 10) {
    return NextResponse.json(
      { error: "امتیاز باید عددی بین ۱ تا ۱۰ باشد" },
      { status: 400 }
    );
  }

  if (typeof type !== "string" || !VALID_TYPES.includes(type)) {
    return NextResponse.json(
      { error: "نوع پیام باید یکی از: نظر، پیشنهاد، انتقاد باشد" },
      { status: 400 }
    );
  }

  if (typeof message !== "string" || !message.trim()) {
    return NextResponse.json(
      { error: "متن پیام الزامی است" },
      { status: 400 }
    );
  }

  const feedback = insertFeedback({
    name: typeof name === "string" && name.trim() ? name.trim() : null,
    rating,
    type,
    message: message.trim(),
  });

  // ارسال ایمیل — خطای ایمیل نباید ثبت نظر را خراب کند
  await sendFeedbackEmail({
    id: feedback.id,
    name: feedback.name,
    rating: feedback.rating,
    type: feedback.type,
    message: feedback.message,
    createdAt: new Date(feedback.createdAt),
  }).catch((err) => {
    console.error("[api/feedback] خطا در ارسال ایمیل:", err);
  });

  return NextResponse.json({ ok: true, id: feedback.id });
}
