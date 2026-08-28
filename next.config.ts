import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "@alheimsins/bigfive-calculate-score",
    "@alheimsins/b5-johnson-120-ipip-neo-pi-r",
  ],
};

export default nextConfig;
