const defaultApiBaseUrl =
  process.env.NODE_ENV === 'production'
    ? 'https://autonomous-ai-data-analysts.onrender.com/api/v1'
    : 'http://localhost:8000/api/v1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || defaultApiBaseUrl,
  },
}

module.exports = nextConfig
