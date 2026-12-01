/* Fill in real public contact and store URLs before production. No analytics or cookies. */
const SITE = Object.freeze({
  contactEmail: 'ypremium0952@gmail.com',
  iosUrl: '',
  androidUrl: ''
});
for (const [key, url] of [['ios', SITE.iosUrl], ['android', SITE.androidUrl]]) {
  const el = document.querySelector(`[data-store="${key}"]`);
  if (!el || !url) continue;
  try {const u = new URL(url); if (u.protocol !== 'https:' || u.hostname !== (key === 'ios' ? 'apps.apple.com' : 'play.google.com')) continue;
    const a = document.createElement('a'); a.className = 'store'; a.href = u.href;
    a.innerHTML = key === 'ios' ? '<small>iOS</small><strong>App Store’dan indir ↗</strong>' : '<small>Android</small><strong>Google Play’den indir ↗</strong>'; el.replaceWith(a);
  } catch {}
}
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE.contactEmail)) {
  for (const el of document.querySelectorAll('[data-contact]')) {el.textContent = SITE.contactEmail; el.href = 'mailto:' + SITE.contactEmail + (el.dataset.contact === 'delete' ? '?subject=' + encodeURIComponent('Kargo Şirketi Simülasyonu – Hesap ve veri silme talebi') : ''); el.hidden = false;}
  for (const el of document.querySelectorAll('[data-contact-missing]')) el.hidden = true;
}
