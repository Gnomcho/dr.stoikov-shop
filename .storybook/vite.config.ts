import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Storybook and its tests run in the browser, so they use this config rather than
// vite.config.ts, whose React Router and Oxygen plugins only work for the full app.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
});
