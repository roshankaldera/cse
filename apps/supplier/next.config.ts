import path from "path";
import { fileURLToPath } from "url";
import type { NextConfig } from "next";

const dir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Self-contained server output for Docker/deploy (.next/standalone).
  output: "standalone",
  // Trace workspace packages from the monorepo root so they're bundled.
  outputFileTracingRoot: path.join(dir, "../.."),
  transpilePackages: ["@pbss/ui", "@pbss/lib", "@pbss/types", "@pbss/mock-data"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
