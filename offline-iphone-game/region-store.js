// The iPhone page remains global, but the App Store does not list this game in
// these five storefronts. Browser locale is only a hint; keep a manual override.
const browserRegion = (navigator.language || '').match(/[-_]([a-z]{2})$/i)?.[1].toUpperCase();
if (['FR', 'DE', 'VN', 'ES', 'IT'].includes(browserRegion)) {
  const appleLinks = document.querySelectorAll('.store-actions a[data-umami-event="app_store_click"]');
  const googleLinks = document.querySelectorAll('.store-actions a[data-umami-event="google_play_click"]');
  const eyebrow = document.querySelector('.hero-copy .eyebrow');
  const title = document.getElementById('page-title');
  const finalCopy = document.querySelector('.cta > p:not(.eyebrow)');
  const videoCta = document.querySelector('.video-cta a');
  const note = document.getElementById('region-store-note');
  const showBoth = document.getElementById('show-both-stores');
  const originals = {
    eyebrow: eyebrow.textContent,
    title: title.textContent,
    finalCopy: finalCopy.textContent,
    videoHref: videoCta.href,
    videoText: videoCta.textContent,
    videoEvent: videoCta.dataset.umamiEvent,
  };

  appleLinks.forEach(link => { link.hidden = true; });
  googleLinks.forEach(link => link.classList.remove('secondary'));
  eyebrow.textContent = 'AVAILABLE ON ANDROID HERE';
  title.textContent = 'Defend five lanes with fruit heroes';
  finalCopy.textContent = 'Google Play is available here. App Store availability depends on your account region.';
  videoCta.href = googleLinks[0].href;
  videoCta.textContent = 'Play on Android';
  videoCta.dataset.umamiEvent = 'google_play_click';
  note.hidden = false;

  showBoth.addEventListener('click', () => {
    appleLinks.forEach(link => { link.hidden = false; });
    googleLinks.forEach(link => link.classList.add('secondary'));
    eyebrow.textContent = originals.eyebrow;
    title.textContent = originals.title;
    finalCopy.textContent = originals.finalCopy;
    videoCta.href = originals.videoHref;
    videoCta.textContent = originals.videoText;
    videoCta.dataset.umamiEvent = originals.videoEvent;
    note.hidden = true;
  });
}
