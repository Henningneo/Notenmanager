/* Abschalt-Service-Worker: Der Notenmanager ist auf https://notenmanager-eabe2.web.app/ umgezogen.
   Ersetzt den alten Service Worker, löscht dessen Zwischenspeicher, meldet sich ab
   und leitet offene Fenster (auch die installierte App) auf die neue Adresse um. */
const NEU = "https://notenmanager-eabe2.web.app/";
function ziel(u) {
  try {
    const p = new URL(u).pathname.replace(/^\/Notenmanager\/?/i, "");
    return NEU + (p.indexOf("beta") === 0 ? "beta/" : "");
  } catch (e) { return NEU; }
}
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    const fenster = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of fenster) { try { await c.navigate(ziel(c.url)); } catch (e) {} }
  })());
});
