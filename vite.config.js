import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    // Inline the small portfolio images so the built preview can run as one file.
    assetsInlineLimit: 200000,
  },
});
