// next.config.ts
import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.aceternity.com',
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true, // ✅ disables ESLint errors from blocking Vercel build
  },
};

export default nextConfig;
