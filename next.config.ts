import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      // Puedes agregar más dominios aquí en el futuro si los necesitas
    ],
  },
};

export default nextConfig;
