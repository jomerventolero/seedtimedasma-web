import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'velosai.pro',
        pathname: '/assets/**',
      },
    ],
  },
}

export default nextConfig
