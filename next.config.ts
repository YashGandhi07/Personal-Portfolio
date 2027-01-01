import type { NextConfig } from "next";

// Pages of the previous site. Old links and search results land on the matching section.
const moved: Record<string, string> = {
  "/browse": "/",
  "/about": "/",
  "/about-me": "/",
  "/skills": "/#tech",
  "/projects": "/#projects",
  "/hardware.html": "/#projects",
  "/experience": "/#experience",
  "/connect": "/#contact",
};

const nextConfig: NextConfig = {
  redirects: async () => Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
};

export default nextConfig;
