import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // One designed 404 for every unknown address, whatever the language prefix.
  experimental: { globalNotFound: true },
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
      // Page links without a language prefix go to the English page. Only page
      // paths match: files such as /projects/neocalc.jpg must never be redirected.
      { source: "/:path(work|projects|about|services|experience|contact)", destination: "/en/:path", permanent: false },
      { source: "/work/:slug([a-z0-9-]+)", destination: "/en/work/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
