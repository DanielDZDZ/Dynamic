/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {},
  // Ensure server-render on dynamic routes when we want it
  poweredByHeader: false,
};

export default nextConfig;