import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   allowedDevOrigins: ["http://192.168.1.17:3000", '192.168.1.17'],
  reactCompiler: true,
};

export default nextConfig;
