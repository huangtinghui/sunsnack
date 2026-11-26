// Loaded into the Workbox service worker (vite.config.ts → workbox.importScripts).
// A tap on a SunSnack notification focuses the open page and asks it to show the suggestion;
// if no page is open, it opens one that does.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const c of all) {
        if ('focus' in c) {
          await c.focus();
          c.postMessage({ type: 'sunsnack:open-suggestion' });
          return;
        }
      }
      await self.clients.openWindow('./?open=suggestion');
    })(),
  );
});
