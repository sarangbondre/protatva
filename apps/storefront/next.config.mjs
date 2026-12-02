import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Vercel builds and runs the app itself; `standalone` output confuses its
// file tracing and is only wanted for the Docker image, which is how this
// deploys everywhere else.
const onVercel = Boolean(process.env.VERCEL);

// Where the API actually lives, when it is not on this origin already. Setting
// it makes this app proxy /api to there, so the browser only ever talks to one
// origin: no CORS, and the session cookie stays first-party. Behind Caddy the
// reverse proxy does this instead and the variable is left unset.
const apiOrigin = process.env.API_ORIGIN?.replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@protatva/contracts"],

  async rewrites() {
    if (!apiOrigin) return [];
    return [{ source: "/api/:path*", destination: `${apiOrigin}/api/:path*` }];
  },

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
