/** @type {import('next').NextConfig} */
const development = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${development ? "'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms`,
  "style-src 'self' 'unsafe-inline' ",
  "font-src 'self' ",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.clarity.ms https://c.bing.com",
  `connect-src 'self' ${development ? "ws: wss:" : ""} https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms`,
  "media-src 'self' blob:", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'",
].join("; ");
const nextConfig = {
  output: "standalone", compress: true, poweredByHeader: false,
  cacheComponents: true, partialPrefetching: true,
  experimental: {cpus: 2},
  allowedDevOrigins: ["127.0.0.1", "localhost", "jiomarketing.in"],
  images: {formats: ["image/avif", "image/webp"]},
  async redirects() { return [{source: "/detail", destination: "/work", permanent: true}, {source: "/opengraph-image", destination: "/social/jio-marketing-social.png", permanent: true}]; },
  async headers() {
    return [
      {source: "/:path*", headers: [
        {key: "X-DNS-Prefetch-Control", value: "on"},
        {key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload"},
        {key: "X-Frame-Options", value: "SAMEORIGIN"},
        {key: "X-Content-Type-Options", value: "nosniff"},
        {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
        {key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()"},
        {key: "Content-Security-Policy", value: contentSecurityPolicy},
      ]},
      // Avoid indexing the review host even when a production build is served there.
      {source: "/:path*", has: [{type: "host", value: "test2\\.avinyacarefoundation\\.org"}], headers: [{key: "X-Robots-Tag", value: "noindex, nofollow"}]},
      {source: "/fonts/:path*", headers: [{key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800"}]},
      {source: "/social/:path*", headers: [{key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800"}]},
      {source: "/brand/:path*", headers: [{key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800"}]},
      {source: "/detail/:path*", headers: [{key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800"}]},
    ];
  },
};
export default nextConfig;
