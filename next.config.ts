import type { NextConfig } from "next";

// The site runs as a Node.js server (not a static export) so that forms,
// the admin panel and the MySQL database work.
const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: {
    // Admin uploads (images up to 8 MB, PDFs up to 12 MB) pass through proxy.ts.
    proxyClientMaxBodySize: "15mb",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/admin",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/admin/login", destination: "/admin", permanent: false },
      { source: "/projects", destination: "/programs/projects", permanent: true },
      { source: "/projects/:slug", destination: "/programs/projects/:slug", permanent: true },
      // Old links from the previous static site (e.g. /about.html).
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page(.+)\\.html", destination: "/:page", permanent: true },
    ];
  },
};

export default nextConfig;
