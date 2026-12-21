import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// In production the staff panel is served by the backend under /staff/.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/staff/" : "/",
  plugins: [react(), tailwindcss()],
  server: { port: 5174 },
}));
