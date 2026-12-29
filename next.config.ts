import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Keeps old Shopify links and search results working after the move.
  async redirects() {
    return [
      { source: "/pages/about-us", destination: "/#about", permanent: true },
      { source: "/pages/contact", destination: "/#contact", permanent: true },
      { source: "/policies/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/products/:path*", destination: "/", permanent: true },
      { source: "/collections/:path*", destination: "/", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
