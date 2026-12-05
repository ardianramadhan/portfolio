import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Situs statis: `next build` menghasilkan folder out/
  output: "export",
  // Optimasi gambar butuh server, jadi dimatikan untuk static export
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
