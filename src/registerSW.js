// Register only in production preview/build; Vite dev has its own asset pipeline.
export function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.warn('Offline features unavailable:', err);
    });
  });
}
