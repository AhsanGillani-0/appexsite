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
      { source: "/consultation", destination: "/request-consultation", permanent: true },
      { source: "/work-permits", destination: "/services/work-permits", permanent: true },
    ];
  },
};

export default nextConfig;

