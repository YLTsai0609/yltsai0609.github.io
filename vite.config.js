import { defineConfig } from "vite";

// base: "./" emits relative asset URLs, so the build works both as a
// user site (https://<user>.github.io/) and a project site
// (https://<user>.github.io/<repo>/) without per-repo configuration.
export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
