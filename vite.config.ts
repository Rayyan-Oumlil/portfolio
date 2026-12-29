import { copyFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/** Vercel serves 404.html, with a real 404 status, for any address that has no file. */
const notFoundPage: Plugin = {
  name: "not-found-page",
  apply: "build",
  closeBundle() {
    copyFileSync(path.resolve(import.meta.dirname, "dist/index.html"), path.resolve(import.meta.dirname, "dist/404.html"));
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), notFoundPage],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10).replaceAll("-", ".")),
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
