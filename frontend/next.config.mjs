const isProduction = process.env.NODE_ENV === "production";

if (isProduction && !process.env.BACKEND_URL) {
  throw new Error("BACKEND_URL is required in production.");
}

/** Spring Boot 側のベース URL。本番では環境変数 BACKEND_URL が必須。 */
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8080";

/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * /api/* を Spring Boot に転送する。
   * 同一オリジンで fetch できるため、開発中にブラウザの CORS を意識しなくてよい。
   * この rewrite は afterFiles 扱いなので、app/api/ 配下に Route Handler を置けばそちらが優先される。
   */
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
