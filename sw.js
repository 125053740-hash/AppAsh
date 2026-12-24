self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  // Permite que la app cumpla el requisito de instalación de Chrome
});