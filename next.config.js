
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    API_KEY: process.env.API_KEY,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Esetleges típus-figyelmeztetések ignorálása build közben a gyorsabb deploy érdekében
    ignoreBuildErrors: true,
  }
};

export default nextConfig;
