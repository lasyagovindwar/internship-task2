// vite.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // Vite treats dist/ as the root after Nunjucks renders index.html there
  root: resolve(__dirname, "dist"),
  publicDir: false,

  build: {
    outDir: resolve(__dirname, "dist"),
    emptyOutDir: false,
    rollupOptions: {
      input: resolve(__dirname, "dist/index.html"),
    },
  },

  server: {
    open: true,
    port: 5173,
  },
});
