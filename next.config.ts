import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(".") },
  // Permanent (308) redirects for retired or merged URLs. Old slugs still get Google impressions,
  // so each points at the live page that now carries its content.
  async redirects() {
    return [
      // Merged Nov 2026: natural methods now a section of the on-cats guide.
      { source: "/flea-and-worming/natural-flea-treatment-for-cats-nz", destination: "/flea-and-worming/how-to-get-rid-of-fleas-on-cats", permanent: true },
      // Early slugs that were renamed before launch.
      { source: "/dental/best-dental-chews-dogs-nz", destination: "/dental/best-dental-chews-for-dogs-nz", permanent: true },
      { source: "/skin-and-coat/best-medicated-shampoo-nz", destination: "/skin-and-coat/best-medicated-dog-shampoo-nz", permanent: true },
      { source: "/supplements/best-senior-dog-supplements-nz", destination: "/supplements/best-supplements-for-senior-dogs-nz", permanent: true },
      { source: "/affiliate-disclosure", destination: "/editorial-policy", permanent: true },
    ];
  },
};

export default nextConfig;
