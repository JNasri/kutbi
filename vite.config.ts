import { defineConfig, loadEnv, type ProxyOptions } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode, isPreview }) => {
  const proxy: Record<string, string | ProxyOptions> = {};
  const useProductionContent =
    command === "serve" && !isPreview &&
    loadEnv(mode, process.cwd(), "DEV_").DEV_USE_PRODUCTION_CONTENT === "true";

  // Match public reads before the local /api catch-all. Never share sessions.
  if (useProductionContent) {
    proxy["^/api/(?:blogs(?:/[a-z0-9-]+)?|catalog)(?:\\?|$)"] = {
      target: "https://www.alkutbigroup.com",
      changeOrigin: true,
      proxyTimeout: 15_000,
      bypass(req) {
        if (req.method !== "GET" && req.method !== "HEAD") return false;
        delete req.headers.cookie;
        delete req.headers.authorization;
      },
      configure(upstream) {
        upstream.on("proxyRes", (response) => {
          delete response.headers["set-cookie"];
        });
      },
    };
  }

  return {
    plugins: [react()],
    server: {
      port: 3000,
      host: "0.0.0.0",
      proxy: {
        ...proxy,
        "/api": "http://localhost:3001",
        "/uploads": "http://localhost:3001",
      },
    },
  };
});
