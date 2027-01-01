/**
 * Unified image resolver.
 * Supports:
 *   1. Local files uploaded via CMS or placed in public/images/... (e.g. "/images/people/alice.jpg")
 *   2. Full external URLs (e.g. "https://...")
 *   3. Legacy Wix media IDs (e.g. "7aac19_...~mv2.jpg") with responsive sizing
 */
const WIX_ID_RE = /^[a-z0-9]+_[a-f0-9]+~mv2\.(jpg|jpeg|png|webp|gif)$/i;

export function isWixId(value) {
  return WIX_ID_RE.test(String(value || '').trim());
}

export function isLocalPath(value) {
  const s = String(value || '').trim();
  return s.startsWith('/') && !s.startsWith('//');
}

export function isExternalUrl(value) {
  return /^https?:\/\//i.test(String(value || '').trim());
}

export function wixResize(id, w, h, q = 82) {
  return `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_${q}/${id}`;
}

export function resolveImage(value, { w = 400, h = 400, q = 82 } = {}) {
  const s = String(value || '').trim();
  if (!s) return '';
  if (isWixId(s)) return wixResize(s, w, h, q);
  if (isLocalPath(s) || isExternalUrl(s)) return s;
  return `/${s.replace(/^\/+/, '')}`;
}

export function resolveImageSet(value, sizes = []) {
  const s = String(value || '').trim();
  if (!isWixId(s) || !sizes.length) return '';
  return sizes.map(([w, h]) => `${wixResize(s, w, h)} ${w}w`).join(', ');
}

export function resolveLightboxUrl(value) {
  const s = String(value || '').trim();
  if (isWixId(s)) return wixResize(s, 1400, 1050, 85);
  return resolveImage(s);
}

export function resolveAbsoluteImageUrl(value, siteUrl) {
  const s = String(value || '').trim();
  if (!s) return '';
  if (isWixId(s)) return wixResize(s, 1200, 630, 82);
  if (isExternalUrl(s)) return s;
  return `${siteUrl.replace(/\/$/, '')}/${s.replace(/^\/+/, '')}`;
}

export function getImageAttr(value) {
  const s = String(value || '').trim();
  return {
    src: resolveImage(s),
    largeSrc: resolveLightboxUrl(s),
    isExternal: isWixId(s) || isExternalUrl(s)
  };
}
