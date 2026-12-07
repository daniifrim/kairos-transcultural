import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    // Cloudflare Workers deploy has no IMAGES binding; sources in public/images are pre-sized.
    unoptimized: true,
  },
};

export default nextConfig;

// Gives `next dev` access to the Cloudflare bindings (D1) through getCloudflareContext().
initOpenNextCloudflareForDev();
