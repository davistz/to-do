import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Pede a cena 3D já no HTML, em paralelo com o resto da página, em vez de só depois que os dados chegam. */
function preloadScene() {
  return {
    name: "preload-scene",
    transformIndexHtml(html, ctx) {
      const chunk = Object.values(ctx.bundle ?? {}).find((c) => c.type === "chunk" && c.name === "scene");
      if (!chunk) return html;
      return [{ tag: "link", attrs: { rel: "modulepreload", crossorigin: true, href: `./${chunk.fileName}` }, injectTo: "head" }];
    },
  };
}

// Em desenvolvimento, /api vai para a API local (uvicorn na porta 8000).
export default defineConfig({
  // Caminhos relativos: funciona na raiz (nginx) e em subpasta (GitHub Pages).
  base: "./",
  plugins: [react(), preloadScene()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // three.js e todos os módulos da cena num arquivo só: um pedido, sem cascata de downloads.
        manualChunks(id) {
          // o utilitário de import() do Vite fica fora da cena, senão a página passaria a depender dela para abrir
          if (id.includes("vite/preload-helper")) return "loader";
          if (id.includes("/node_modules/three/") || id.includes("/src/hero/scene/") || id.endsWith("/src/hero/houseConfig.js")) return "scene";
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: { "/api": process.env.API_URL || "http://localhost:8000" },
  },
});
