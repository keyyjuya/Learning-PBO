import type { NextConfig } from "next";

/**
 * When GITHUB_PAGES=true (set by the Pages workflow) the app is exported as a
 * fully static site served from https://<user>.github.io/PBOVERSE/.
 * Locally the flag is absent so `next dev` and a normal production build keep
 * working from the site root.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "Learning-PBO";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
        images: { unoptimized: true },
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;