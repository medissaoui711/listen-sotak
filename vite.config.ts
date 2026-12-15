import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://<owner>.github.io/listen-sotak/
export default defineConfig({
  plugins: [react()],
  base: "/listen-sotak/",
});
