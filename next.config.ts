import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
  trailingSlash: true,
  // GitHub Pages publica bajo el nombre del repositorio.
  basePath: process.env.BASE_PATH || "",
};

export default nextConfig;
