import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this folder so Turbopack ignores stray
  // lockfiles further up the filesystem.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
