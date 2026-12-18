// @ts-check
import { defineConfig } from "astro/config";

// GitHub Pages serves static files from /docs on master,
// so every page is prerendered to HTML at build time.
export default defineConfig({
  site: "https://okskmk2.github.io",
  outDir: "./docs",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "ko",
    locales: ["ko", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
