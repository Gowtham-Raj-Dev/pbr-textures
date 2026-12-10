/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    cpus: 3,
  },
  env: {
    NEXT_PUBLIC_SITE_URL: isProd ? "https://pbr-textures.codelove.in" : "http://localhost:3000",
  },
};

export default nextConfig;
