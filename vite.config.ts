import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // "r2" makes every file name new once, so browsers that cached a bad copy
        // of the old names fetch fresh files. Bump it if that ever happens again.
        entryFileNames: "assets/[name]-r2-[hash].js",
        chunkFileNames: "assets/[name]-r2-[hash].js",
        assetFileNames: "assets/[name]-r2-[hash][extname]",
      },
    },
  },
  server: {
    watch: { ignored: ["**/.taste-skill/**", "**/dist/**"] },
  },
});
