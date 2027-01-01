import { esc } from '../../lib/html.mjs';
import { resolveImage, resolveImageSet } from '../../lib/media.mjs';
import { subHeader } from '../components.mjs';

export function renderGallery(content) {
  const { gallery } = content;
  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery/' }],
    'Life in the lab',
    'Conferences, poster sessions, thesis defences, awards and group events. Select a photo to view it at full size.',
    'gallery'
  )}
  <section class="sec-wrap"><div class="wrap">
    ${(gallery.albums || []).map((album, gi) => `<div class="sec"${gi === 0 ? ' style="margin-top:0"' : ''}>
      <h2>${esc(album.title)}</h2>
      <div class="gal">
        ${(album.photos || []).map(p => {
          const src = resolveImage(p.image, { w: 600, h: 450 });
          const srcset = resolveImageSet(p.image, [[400, 300], [800, 600]]);
          return `<figure class="reveal" data-id="${esc(p.image)}" data-c="${esc(p.caption)}" tabindex="0" role="button" aria-label="Open photo: ${esc(p.caption)}">
            <img width="600" height="450" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous"
              src="${esc(src)}"
              ${srcset ? `srcset="${esc(srcset)}" sizes="(max-width: 640px) 100vw, 340px"` : ''}
              alt="${esc(p.caption)}" data-initials="•">
            <figcaption>${esc(p.caption)}</figcaption>
          </figure>`;
        }).join('')}
      </div>
    </div>`).join('')}
  </div></section>`;
}
