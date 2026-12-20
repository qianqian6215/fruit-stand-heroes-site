// Match the homepage's browser-region store handoff while allowing a manual choice.
const browserRegion = (navigator.language || '').match(/[-_]([a-z]{2})$/i)?.[1].toUpperCase();
if (['FR', 'DE', 'VN', 'ES', 'IT'].includes(browserRegion)) {
  const appleLinks = document.querySelectorAll('.store-actions a[data-umami-event="app_store_click"]');
  const storeGroups = document.querySelectorAll('.store-actions');
  const eyebrow = document.querySelector('.hero .eyebrow');
  const note = document.getElementById('region-store-note');
  const showBoth = document.getElementById('show-both-stores');

  appleLinks.forEach(link => { link.hidden = true; });
  storeGroups.forEach(group => group.setAttribute('aria-label', 'Download Fruit Stand Battle on Google Play'));
  eyebrow.textContent = 'AVAILABLE ON ANDROID';
  note.hidden = false;

  showBoth.addEventListener('click', () => {
    appleLinks.forEach(link => { link.hidden = false; });
    storeGroups.forEach(group => group.setAttribute('aria-label', 'Choose your app store'));
    eyebrow.textContent = 'FREE ON IPHONE, IPAD AND ANDROID';
    note.hidden = true;
  });
}
