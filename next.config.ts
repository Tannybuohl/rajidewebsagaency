import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@hugeicons/react", "@hugeicons/core-free-icons"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/api/portraits/**",
      },
    ],
  },
};

export default nextConfig;
