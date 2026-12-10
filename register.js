if ('serviceWorker' in navigator && window.isSecureContext) {
  const script = document.currentScript;
  if (script) {
    const worker = new URL('sw.js', script.src);
    navigator.serviceWorker.register(worker).catch(error => console.warn('离线功能未启用', error));
  }
}
