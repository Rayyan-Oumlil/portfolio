import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { CASE_STUDIES } from "./src/lib/caseStudies";

/** Vercel serves 404.html, with a real 404 status, for any address that has no file. */
const notFoundPage: Plugin = {
  name: "not-found-page",
  apply: "build",
  closeBundle() {
    copyFileSync(path.resolve(import.meta.dirname, "dist/index.html"), path.resolve(import.meta.dirname, "dist/404.html"));
  },
};

/** Replaces the one match of `pattern`; a page left with the home page's title or link would mislead. */
function replaceOnce(html: string, pattern: RegExp, text: string) {
  if (!pattern.test(html)) throw new Error(`index.html has no ${pattern}`);
  return html.replace(pattern, () => text);
}

const escapeAttribute = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

/** One HTML file per project page, so each address exists and shows its own preview when shared. */
const caseStudyPages: Plugin = {
  name: "case-study-pages",
  apply: "build",
  closeBundle() {
    const dist = path.resolve(import.meta.dirname, "dist");
    const home = readFileSync(path.join(dist, "index.html"), "utf8");
    for (const { slug, title, headline, problem } of CASE_STUDIES) {
      const url = `https://rayyanoumlil.com/work/${slug}`;
      const [name, about] = [`${title}: ${headline[0]}`, problem[0]].map(escapeAttribute);
      const page = [
        [/<title>.*?<\/title>/, `<title>${title} — Rayyan Oumlil</title>`],
        [/<meta name="description"[^>]*>/, `<meta name="description" content="${about}" />`],
        [/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`],
        [/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${name}" />`],
        [/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${about}" />`],
        [/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`],
      ].reduce((html, [pattern, text]) => replaceOnce(html, pattern as RegExp, text as string), home);
      mkdirSync(path.join(dist, "work", slug), { recursive: true });
      writeFileSync(path.join(dist, "work", slug, "index.html"), page);
    }
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), notFoundPage, caseStudyPages],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10).replaceAll("-", ".")),
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
