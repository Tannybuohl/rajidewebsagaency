import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@hugeicons/react", "@hugeicons/core-free-icons"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
