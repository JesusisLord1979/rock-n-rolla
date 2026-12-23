// Registration is opt-in so first playback only fetches the selected instrument banks.
export function bindOfflineInstall() {
  const save = document.getElementById('saveProject');
  if (!save || document.getElementById('saveOffline')) return;
  const button = document.createElement('button');
  button.id = 'saveOffline';
  button.type = 'button';
  button.textContent = 'Save for offline use';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  status.id = 'offlineStatus';
  document.getElementById('offlineTools').append(button,status);

  let workers;
  try { workers = navigator.serviceWorker; } catch { /* Some embedded browsers deny access. */ }
  if (!workers || !['http:', 'https:'].includes(location.protocol)) {
    button.disabled = true;
    status.textContent = 'Open the Workshop over HTTPS or localhost in a browser that supports offline storage.';
    return;
  }
  const url = new URL('./sw.js', document.baseURI);
  const scope = new URL('./', url).href;
  function showReady(reg) {
    button.disabled = false;
    button.textContent = 'Check offline update';
    status.textContent = reg.waiting ? 'Update saved. Close all Workshop tabs to use it.' : 'Saved for offline use.';
  }
  function watch(reg) {
    const worker = reg.installing;
    if (!worker) { if (reg.active || reg.waiting) showReady(reg); return; }
    button.disabled = true;
    status.textContent = 'Saving the Workshop and its SoundFonts…';
    const change = () => {
      if (worker.state === 'redundant') {
        if (!reg.active) registration = undefined;
        button.disabled = false;
        status.textContent = 'Offline installation failed. Check storage and the connection, then retry.';
      } else if (worker.state === 'activated' || (worker.state === 'installed' && reg.active)) {
        showReady(reg);
      }
    };
    worker.addEventListener('statechange', change);
    change();
  }
  let registration;
  function observe(reg) {
    if (registration !== reg) {
      registration = reg;
      reg.addEventListener('updatefound', () => watch(reg));
    }
    watch(reg);
  }
  workers.getRegistration(scope).then(reg => {
    if (reg && reg.scope === scope && [reg.active, reg.waiting, reg.installing].some(w => w?.scriptURL === url.href)) observe(reg);
  }).catch(() => {});
  button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = registration ? 'Checking for an update…' : 'Preparing offline installation…';
    try {
      if (registration) {
        await registration.update();
        watch(registration);
      } else {
        observe(await workers.register(url.href, {scope, updateViaCache: 'none'}));
      }
    } catch (error) {
      button.disabled = false;
      status.textContent = 'Could not save the Workshop offline. ' + error.message;
    }
  });
}
