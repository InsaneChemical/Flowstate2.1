import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Keep the Vercel default domain from competing with the real domain in search.
      {
        source: "/:path*",
        has: [{ type: "host", value: "flowstate-2-0.vercel.app" }],
        destination: "https://www.flowstatemedia.co.za/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;