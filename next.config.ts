import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  // Keep old bookmarks working after the placeholder place routes were retired.
  async redirects() {
    return [
      { source: "/place1", destination: "/senggigi", permanent: false },
      { source: "/place2", destination: "/tanjung-bias", permanent: false },
    ];
  },
};

export default nextConfig;
