import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Vercel builds and runs the app itself; `standalone` output confuses its
// file tracing and is only wanted for the Docker image, which is how this
// deploys everywhere else.
const onVercel = Boolean(process.env.VERCEL);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@protatva/contracts"],
  ...(onVercel
    ? {}
    : {
        // Emits a self-contained server with only the files it actually uses,
        // which keeps the container small and resident memory low on a 2 GB box.
        output: "standalone",
        outputFileTracingRoot: path.join(__dirname, "../../"),
      }),
};

export default nextConfig;
