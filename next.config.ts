import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  // async rewrites() {
  //   return [
  //     {
  //       source: "/api/:path",
  //       destination: "https://api.project.admin.profilix.id/api/v1/:path*",
  //     },
  //   ];
  // },
  // async headers() {
  //   return [
  //     {
  //       source: "/(.*)",
  //       headers: [
  //         {
  //           key: "X-Content-Type-Options",
  //           value: "nosniff",
  //         },
  //         {
  //           key: "X-Frame-Options",
  //           value: "DENY", // Bisa juga SAMEORIGIN | DENY jika ingin di-embed di domain yang sama
  //         },
  //         {
  //           key: "X-XSS-Protection",
  //           value: "1; mode=block",
  //         },
  //         {
  //           key: "Strict-Transport-Security",
  //           value: "max-age=31536000; includeSubDomains; preload",
  //         },
  //         {
  //           key: "Content-Security-Policy",
  //           value: `frame-ancestors 'none';`, // "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.fatwaplus.id; img-src 'self' https://*; style-src 'self' 'unsafe-inline'; frame-ancestors 'none';",
  //         },
  //         {
  //           key: "Referrer-Policy",
  //           value: "strict-origin-when-cross-origin",
  //         },
  //         {
  //           key: "Permissions-Policy",
  //           value: "geolocation=(), microphone=(), camera=()",
  //         },
  //       ],
  //     },
  //   ];
  // },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
