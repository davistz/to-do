// Guarda no aparelho os arquivos de código da página (pasta assets/, nomes com hash: nunca mudam de conteúdo),
// para a cena 3D abrir rápido da segunda visita em diante. Dados e HTML sempre vêm da rede.
const CACHE = "solar-assets-v1";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.includes("/assets/")) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(request);
      if (hit) return hit;
      const response = await fetch(request);
      if (response.ok) {
        cache.put(request, response.clone());
        // Limpa versões antigas: fica só com o que a página atual pede.
        cache.keys().then((keys) => {
          if (keys.length > 60) keys.slice(0, keys.length - 60).forEach((k) => cache.delete(k));
        });
      }
      return response;
    })
  );
});
