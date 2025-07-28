import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable custom server
  serverExternalPackages: ['express'],
  // Enable SSR for all pages by default
  output: 'standalone',
  // Optimize for performance
  compress: true,
  poweredByHeader: false,
  // Enable static optimization where possible
  trailingSlash: false,
  // Enable image optimization
  images: {
    domains: ['localhost', 'images.unsplash.com'],
    unoptimized: false
  }
};

export default nextConfig;
