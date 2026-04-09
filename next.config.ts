import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";
import { buildRemoteImagePatterns } from "./src/lib/site-assets";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: buildRemoteImagePatterns(),
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
