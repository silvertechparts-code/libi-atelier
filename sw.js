// Offline cache for liAnn: app shell is cached, network first so updates arrive.
const C = "libi-v66";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "theme-linen.jpg", "theme-leather.jpg", "theme-room.jpg"].map((u) => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", (e) => {
  // only our own files and fonts; everything else (Google AI, Supabase…) goes straight to the network untouched
  if (e.request.method !== "GET" || !(e.request.url.startsWith(self.location.origin) || e.request.url.includes("fonts.g"))) return;
  const own = e.request.url.startsWith(self.location.origin);
  e.respondWith(fetch(own ? e.request.url : e.request, own ? { cache: "no-cache", credentials: "same-origin" } : undefined).then((r) => { if (r.ok && (e.request.url.startsWith(self.location.origin) || e.request.url.includes("fonts.g"))) { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request)));
});

/* Daily reminder in the background (Chrome, installed app): reads today's orders straight from IndexedDB */
const idb = (store) => new Promise((res) => { const r = indexedDB.open("libi-atelier"); r.onerror = () => res([]); r.onupgradeneeded = () => r.transaction.abort();
  r.onsuccess = () => { const db = r.result; try { const q = db.transaction(store).objectStore(store).getAll(); q.onsuccess = () => { res(q.result || []); db.close(); }; q.onerror = () => { res([]); db.close(); }; } catch (e) { db.close(); res([]); } }; });
const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
async function dailyNote() {
  const [orders, customers, meta] = await Promise.all([idb("orders"), idb("customers"), idb("meta")]);
  const st = (meta.find((m) => m.id === "settings") || {}).value || {}; if (!st.remind) return;
  const now = new Date(); const td = iso(now); const tm = iso(new Date(now.getTime() + 864e5));
  if ((meta.find((m) => m.id === "remind") || {}).date === td || now.getHours() < 6) return;
  const ml = st.lang === "ml"; const name = (o) => (customers.find((c) => c.id === o.customerId) || {}).name || "—";
  const lines = [];
  [[td, ml ? "ഇന്ന്" : "Today"], [tm, ml ? "നാളെ" : "Tomorrow"]].forEach(([d, l]) => {
    const it = [...orders.filter((o) => o.status !== "delivered" && o.due === d).map(name), ...orders.filter((o) => o.status !== "delivered" && o.trial === d).map((o) => name(o) + (ml ? " (ട്രയൽ)" : " (trial)"))];
    if (it.length) lines.push(l + ": " + it.join(", "));
  });
  if (!lines.length) return;
  await self.registration.showNotification(ml ? "liAnn · ഇന്നത്തെ ലിസ്റ്റ്" : "liAnn · today’s list", { body: lines.join("\n"), icon: "icon-192.png", badge: "icon-192.png", tag: "libi-daily", data: { open: "calendar" } });
  const r = indexedDB.open("libi-atelier"); r.onsuccess = () => { const db = r.result; try { const tx = db.transaction("meta", "readwrite"); tx.objectStore("meta").put({ id: "remind", date: td }); tx.oncomplete = tx.onerror = () => db.close(); } catch (e) { db.close(); } };
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "libi-daily") e.waitUntil(dailyNote()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => { const c = cs.find((x) => x.url.startsWith(self.registration.scope)); return c ? c.focus() : clients.openWindow("./?open=calendar"); }));
});
