# be-vaghte-hich

سایت کافه «به وقت هیچ» — معرفی کافه، منوی آنلاین (`/menu`) و فرم نظرسنجی مشتریان (`/feedback`).

سند کامل مشخصات: [SPEC.md](SPEC.md)

## اجرا

```bash
npm install
npm run dev       # حالت توسعه — http://localhost:3000
# یا
npm run build && npm start   # حالت production
```

- منو را فقط از طریق ویرایش `src/data/menu.json` تغییر دهید (بدون تغییر کد).
- اطلاعات کافه و گالری در `src/data/site.json` است.
- نظرهای مشتریان در `data/app.db` (SQLite) ذخیره می‌شوند و در صورت تنظیم SMTP به ایمیل هم ارسال می‌گردند (فایل `.env` را بر اساس `.env.example` بسازید).
