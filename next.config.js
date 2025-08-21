/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  experimental: {
    // Help with hydration issues
    optimizePackageImports: ['framer-motion'],
  },
};

module.exports = nextConfig;
