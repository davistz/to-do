import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Em desenvolvimento, /api vai para a API local (uvicorn na porta 8000).
export default defineConfig({
  // Caminhos relativos: funciona na raiz (nginx) e em subpasta (GitHub Pages).
  base: "./",
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": process.env.API_URL || "http://localhost:8000" },
  },
});
