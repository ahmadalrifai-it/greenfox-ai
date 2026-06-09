/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lint soll den Vercel-Build nicht blockieren (Prototyp).
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
