import path from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import { oxygen } from "@shopify/mini-oxygen/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { optimizedImages } from "./vite/optimized-images";

const oxygenPlugins = oxygen();
const oxygenPlugin = oxygenPlugins.find((plugin) => plugin.name === "oxygen:main");

if (!oxygenPlugin?.api) {
  throw new Error("MiniOxygen plugin API is unavailable.");
}

// From Shopify's template: MiniOxygen infers a compatibility date from the Hydrogen
// version that its runtime doesn't support yet. Remove once MiniOxygen handles it.
oxygenPlugin.api.registerPluginOptions({ compatibilityDate: "2026-04-01" });

export default defineConfig({
  plugins: [
    optimizedImages({ component: path.resolve("app/components/ui/picture.tsx") }),
    tailwindcss(),
    ...oxygenPlugins,
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    // Lets a strict Content-Security-Policy work without inlined base64 assets.
    assetsInlineLimit: 0,
  },
  ssr: {
    optimizeDeps: {
      include: [
        "react",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "react-dom",
        "react-dom/server",
        "react-router > set-cookie-parser",
        "react-router > cookie",
        "react-router",
        // CommonJS, so the Oxygen worker runtime can't load it unbundled.
        "@base-ui/react > use-sync-external-store/shim",
        "@base-ui/react > use-sync-external-store/shim/with-selector",
      ],
    },
  },
});
