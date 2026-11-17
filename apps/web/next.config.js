import createMDX from "@next/mdx";

import { getAllowedDevOrigins } from "../../scripts/lan-dev.mjs";
import { settleSiteUrls } from "../../scripts/site-urls.mjs";

const siteUrls = settleSiteUrls("NEXT_PUBLIC_WEB_URL");
await import("./src/env.js");

/** @type {import("next").NextConfig} */
const config = {
  env: siteUrls,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    qualities: [75, 85, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "scibly-assets.s3.eu-central-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: [
    "@scibly/auth",
    "@scibly/i18n",
    "@scibly/next-proxy",
    "@scibly/routes",
    "@scibly/ui",
    "@scibly/schemas",
    "@scibly/lib",
    "@scibly/observability",
  ],
  allowedDevOrigins: getAllowedDevOrigins(),
  experimental: {
    mdxRs: {
      mdxType: "gfm",
    },
  },
  skipTrailingSlashRedirect: true,
};

const withMDX = createMDX({});

export default withMDX(config);
