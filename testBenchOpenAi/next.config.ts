import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
  transpilePackages: ["@openuidev/react-ui", "@openuidev/react-headless", "@openuidev/lang-react"],
};

export default nextConfig;
