import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Performance optimizations */

  // Compress responses
  compress: true,

  // Production source maps (disable for faster builds)
  productionBrowserSourceMaps: false,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // React strict mode
  reactStrictMode: true,

  // Experimental features for better performance
  experimental: {
    // Enable optimized package imports
    optimizePackageImports: ['@mui/material', '@mui/icons-material'],
  },

  // Turbopack config (required for Next.js 16)
  turbopack: {},
};

export default withBundleAnalyzer(nextConfig);
