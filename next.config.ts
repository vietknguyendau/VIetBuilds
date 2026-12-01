import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Projects moved to /work; renamed case studies keep working.
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/microdough-cookie-club", destination: "/work/popup-feedback-giveaway", permanent: true },
      { source: "/projects/lus-academy", destination: "/work/restaurant-training-platform", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      // One canonical address: the project's vercel.app hostname goes to the real domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "vietbuilds\\.vercel\\.app" }],
        destination: "https://www.vietnguyendau.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
