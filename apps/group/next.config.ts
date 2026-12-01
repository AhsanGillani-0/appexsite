import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@apex/config", "@apex/content", "@apex/ui", "@apex/seo", "@apex/forms"],
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/group", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

