import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@redas/types", "@redas/auth", "@redas/utils", "@redas/validators"],
};

export default nextConfig;
