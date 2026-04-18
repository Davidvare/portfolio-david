import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // allow local SVG placeholder — replace when a real JPG is added
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
