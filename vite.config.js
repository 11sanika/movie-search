import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes the built files work on GitHub Pages (any sub-path)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
