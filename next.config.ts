import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // One address for search engines: www goes to the bare domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.emmanuelokechukwu.online" }],
        destination: "https://emmanuelokechukwu.online/:path*",
        permanent: true,
      },
      { source: "/", destination: "/en", permanent: true },
      // Links without a language prefix go to the English page.
      {
        source: "/:path(work|projects|about|services|experience|contact)/:rest*",
        destination: "/en/:path/:rest*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
