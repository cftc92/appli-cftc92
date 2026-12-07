// Service worker de l'appli CFTC 92
// IMPORTANT : à chaque modification de l'appli, changer le numéro de VERSION
// pour que les téléphones récupèrent la nouvelle version.
const VERSION = "cftc92-v8";

const FICHIERS = [
  "./",
  "./index.html",
  "./app.js",
  "./textes.js",
  "./contenus.js",
  "./icones/qr-appli.png",
  "./logo-ud92.png",
  "./logo-ud92-couleur.png",
  "./plan-acces.jpg",
  "./manifest.webmanifest",
  "./icones/icone-192.png",
  "./icones/icone-512.png",
  "./icones/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (contenu toujours à jour), cache si pas de connexion
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((rep) => {
        const copie = rep.clone();
        caches.open(VERSION).then((c) => c.put(req, copie));
        return rep;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
