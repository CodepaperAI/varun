import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: appDir,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Blog images. Keep in sync with UPLIFT_IMAGE_HOST in src/lib/uplift.ts.
      { protocol: "https", hostname: "uplift-ai-images.b-cdn.net" },
    ],
  },
};

export default nextConfig;
