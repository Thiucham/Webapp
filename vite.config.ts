import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { reactRouter } from "@react-router/dev/vite";
import { VitePWA } from "vite-plugin-pwa";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  base: "/Webapp/",

  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
    VitePWA({
      outDir: "build/client",
      registerType: "autoUpdate",
      manifest: {
        name: "Thiucham",
        short_name: "Thiucham",
        description: "Thiucham Web App",
        display: "standalone",
        start_url: "./",
        scope: "./",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,ico,png,svg,woff2}"],
      },
      navigateFallback: null,

      cleanupOutdatedCaches: true,
    }),
  ],
  server: {
    host: true,
  },
});
