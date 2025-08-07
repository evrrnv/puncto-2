import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/, // Match all .svg files
      issuer: /\.[jt]sx?$/, // Ensure the issuer is a JavaScript/TypeScript file
      use: ['@svgr/webpack'], // Use @svgr/webpack loader
    });

    return config; // Return the updated config
  },
};

export default nextConfig;
