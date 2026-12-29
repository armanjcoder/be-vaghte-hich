/** @type {import('next').NextConfig} */
const isStatic = process.env.BUILD_STATIC === "1";

const nextConfig = {
  // برای هاست‌های اشتراکی بدون Node (سی‌پنل): خروجی کاملاً استاتیک در ./out
  ...(isStatic ? { output: "export" } : {}),
};

export default nextConfig;
