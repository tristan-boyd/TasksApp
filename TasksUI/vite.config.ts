import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import mkcert from "vite-plugin-mkcert";
import path from "path";

export default defineConfig(({ command, mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    devtools(),
    // Local HTTPS for the dev server only; skipping it in build/test avoids
    // the plugin's GitHub API call to download mkcert (rate-limited in CI).
    command === "serve" && mode !== "test" && mkcert(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
  },
}));
