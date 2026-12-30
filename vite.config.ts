import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built app work on GitHub Pages project sites
// like https://USERNAME.github.io/REPO-NAME/
export default defineConfig({
  plugins: [react()],
  base: "./",
});
