import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { optimizedImages } from "../vite/optimized-images";

// Storybook and its tests run in the browser, so they use this config rather than
// vite.config.ts, whose React Router and Oxygen plugins only work for the full app.
export default defineConfig({
  plugins: [optimizedImages({ component: path.resolve("app/components/ui/picture.tsx") }), react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});
