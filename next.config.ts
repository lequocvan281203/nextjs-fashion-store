// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {};

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cách 1: Dùng domains (đơn giản)
    domains: ["images.unsplash.com"],
    // Cách 2: Dùng remotePatterns (chuẩn Next.js 15)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
