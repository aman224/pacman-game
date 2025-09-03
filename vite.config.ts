import { defineConfig } from "vite";

export default defineConfig({
  // This is the crucial part
  base: "./",

  build: {
    outDir: "dist",
  },
});
