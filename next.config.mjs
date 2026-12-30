/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return ["fonts", "models", "textures", "glass", "work"].map(folder => ({
      source: `/${folder}/:path*`,
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    }));
  },
  reactStrictMode: true,
  distDir: process.env.ELXR_BUILD_DIR || ".next",
};

export default nextConfig;
