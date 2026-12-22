// Browser locale is only a hint. These five App Store storefronts do not list
// the game, so prioritize the Android download and keep a manual override.
const browserRegion = (navigator.language || '').match(/[-_]([a-z]{2})$/i)?.[1].toUpperCase();
if (['FR', 'DE', 'VN', 'ES', 'IT'].includes(browserRegion)) {
  const appleLinks = document.querySelectorAll('.store-actions a[data-umami-event="app_store_click"]');
  const note = document.getElementById('region-store-note');
  const showBoth = document.getElementById('show-both-stores');
  const closingCopy = document.getElementById('closing-store-copy');
  const originalCopy = closingCopy.textContent;

  appleLinks.forEach(link => { link.hidden = true; });
  closingCopy.textContent = 'Free on Android. Works offline after installation. App Store availability depends on your account region.';
  note.hidden = false;

  showBoth.addEventListener('click', () => {
    appleLinks.forEach(link => { link.hidden = false; });
    closingCopy.textContent = originalCopy;
    note.hidden = true;
  });
}
