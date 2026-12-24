'use strict';
const keep = document.getElementById('keep');
const install = document.getElementById('install');
const statusLine = document.getElementById('status');
let installEvent;
let ready = false;
function showInstall() {
  install.hidden = !ready || !installEvent || matchMedia('(display-mode: standalone)').matches;
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installEvent = event;
  showInstall();
});
install.addEventListener('click',async () => {
  if (!installEvent) return;
  const event = installEvent;
  installEvent = null;
  showInstall();
  await event.prompt();
});
function saved() {
  ready = true;
  keep.hidden = true;
  statusLine.textContent = 'All nine tools are ready offline in this browser.';
  showInstall();
}
if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
  const script = new URL('./worker.js', location.href).href;
  const scope = new URL('./',location.href).href;
  keep.hidden = false;
  const checkActive = () => {
    if (navigator.serviceWorker.controller?.scriptURL === script) saved();
  };
  navigator.serviceWorker.addEventListener('controllerchange', checkActive);
  checkActive();
  keep.addEventListener('click', async () => {
    keep.disabled = true;
    statusLine.textContent = 'Saving the tools…';
    try {
      const registration = await navigator.serviceWorker.register(script, {scope});
      const worker = registration.installing || registration.waiting || registration.active;
      if (!worker) throw Error();
      const check = () => {
        if (worker.state === 'activated') saved();
        if (worker.state === 'redundant' && !ready) failed();
      };
      worker.addEventListener('statechange',check);
      check();
    } catch { failed(); }
  });
} else {
  statusLine.textContent = 'Use Save HTML for each tool in this browser.';
}
function failed() {
  keep.disabled = false;
  statusLine.textContent = 'Could not save all tools. Reconnect and try again, or save individual HTML files.';
}
