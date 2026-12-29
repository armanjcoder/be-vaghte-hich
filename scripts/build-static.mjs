/**
 * بیلد استاتیک برای هاست سی‌پنل — خروجی: ./out
 * نکته: مسیرهای API (مثل /api/feedback) با output:"export" سازگار نیستند؛
 * این اسکریپت پوشهٔ src/app/api را موقتاً خارج از درخت ساخت می‌برد و بعد برمی‌گرداند.
 */
import { renameSync, existsSync, rmdirSync } from "fs";
import { execSync } from "child_process";
import path from "path";

const root = process.cwd();
const api = path.join(root, "src", "app", "api");
const hold = path.join(root, ".api-hold");

const restore = () => {
  if (existsSync(hold)) {
    if (existsSync(api)) rmdirSync(api, { recursive: true, force: true });
    renameSync(hold, api);
  }
};

try {
  if (existsSync(api)) renameSync(api, hold);
  execSync("next build", {
    stdio: "inherit",
    env: { ...process.env, BUILD_STATIC: "1", NEXT_PUBLIC_FEEDBACK_ENDPOINT: "/feedback.php" },
  });
  console.log("\n✓ خروجی استاتیک ساخته شد: ./out — پوشهٔ out را داخل public_html آپلود کن (+ feedback.php)");
} catch (err) {
  console.error("بیلد استاتیک شکست خورد:", err?.message || err);
  restore();
  process.exit(1);
}
restore();
