import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  root: "showcase",
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "tabletop-ui": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "../dist-showcase",
    emptyOutDir: true,
  },
});
