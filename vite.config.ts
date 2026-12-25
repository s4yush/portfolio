import { defineConfig } from "vite";

export default defineConfig({
  // Keep pictures out of the JavaScript, so the page starts sooner.
  build: { assetsInlineLimit: 0 },
});
