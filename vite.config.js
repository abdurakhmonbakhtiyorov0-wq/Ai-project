import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Avoid resolving the `browser` field which points at CSS in some packages
  // (daisyui's package.json has a `browser` entry pointing to daisyui.css).
  // When Vite's dev server runs in Node, this can cause the ESM loader to
  // attempt to import a .css file and fail with "Unknown file extension '.css'".
  resolve: {
    mainFields: ["module", "main"],
  },
});
