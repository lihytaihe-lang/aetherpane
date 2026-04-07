import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-router")) {
            return "router-vendor";
          }

          if (id.includes("node_modules/react-dom")) {
            return "react-dom-vendor";
          }

          if (id.includes("node_modules/react/")) {
            return "react-vendor";
          }

          if (
            id.includes("/src/components.jsx") ||
            id.includes("/src/theme.jsx")
          ) {
            return "app-shell";
          }

          if (id.includes("/src/ui.jsx")) {
            return "ui";
          }
        },
      },
    },
  },
  server: {
    port: 4173,
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    exclude: ["tests/**", "node_modules/**"],
  },
});
