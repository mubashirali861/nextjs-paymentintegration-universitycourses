import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Force cache invalidation
  generateBuildId: () => {
    return `build-${Date.now()}`;
  },
  // Add headers to prevent caching issues
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          },
        ],
      },
    ];
  },
};

export default nextConfig;
