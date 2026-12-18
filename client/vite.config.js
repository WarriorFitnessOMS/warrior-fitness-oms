// Vite settings for the React app
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The site lives at /v1/ on the server
  base: "/v1/",
  server: {
    port: 5180,
    // Send /api calls to the backend server
    proxy: {
      "/v1/api": { target: "http://localhost:4000", rewrite: (path) => path.replace("/v1", "") },
    },
  },
});
