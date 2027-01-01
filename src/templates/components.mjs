import { esc, initials, makeBibtex, formatAuthors } from '../lib/html.mjs';
import { resolveImage, resolveImageSet } from '../lib/media.mjs';
import { renderSubHeroBg } from './backgrounds.mjs';

export function personCard(person) {
  const src = resolveImage(person.photo, { w: 360, h: 360 });
  const srcset = resolveImageSet(person.photo, [[240, 240], [480, 480]]);
  return `<article class="person reveal">
    <div class="avatar-wrap">
      <img class="photo" width="320" height="320" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous"
        src="${esc(src)}"
        ${srcset ? `srcset="${esc(srcset)}" sizes="(max-width: 600px) 45vw, 220px"` : ''}
        ${person.objectPosition ? `style="object-position:${esc(person.objectPosition)}"` : ''}
        alt="${esc(person.name)}" data-initials="${esc(initials(person.name))}">
    </div>
    <h3>${esc(person.name)}</h3>
    <p>${esc(person.role)}</p>
  </article>`;
}

export function pubRow(p) {
  const tags = (p.themes || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
  const oaBadge = p.openAccess ? '<span class="tag tag-oa">Open access</span>' : '';
  const citedBadge = p.citations > 0 ? `<span class="tag tag-cited">Cited by ${p.citations}</span>` : '';
  const authorsHtml = p.authors && p.authors.length ? `<div class="pub-authors">${formatAuthors(p.authors)}</div>` : '';
  const bib = esc(makeBibtex(p));

  return `<article class="pub" data-year="${p.year}" data-cited="${p.citations || 0}" data-topics="${esc((p.themes || []).join('; '))}" data-search="${esc((p.title + ' ' + p.venue + ' ' + (p.authors || []).join(' ')).toLowerCase())}">
    <span class="y">${p.year}</span>
    <div class="pub-body">
      <h3>${esc(p.title)}</h3>
      ${authorsHtml}
      <p class="pub-meta"><em>${esc(p.venue)}</em><span class="pub-tags">${citedBadge}${oaBadge}${tags}</span></p>
    </div>
    <div class="pub-actions">
      <button type="button" class="pub-btn copy-bib" data-bib="${bib}" aria-label="Copy BibTeX citation">BibTeX</button>
      <a class="pub-btn" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>
    </div>
  </article>`;
}

/**
 * Centered alternating vertical timeline with transparent, compact cards
 * and distinct styles for Education ("edu") and Career ("career").
 * Collapses cleanly to a single-column left-rail timeline on mobile.
 */
export function modernTimeline(items, { variant = 'career' } = {}) {
  const isEdu = variant === 'edu';
  return `<ol class="alt-tl alt-tl-${isEdu ? 'edu' : 'career'}">
    ${items.map((item, idx) => {
      const side = idx % 2 === 0 ? 'left' : 'right';
      return `<li class="atl-item atl-${side} reveal">
        <span class="atl-node" aria-hidden="true"></span>
        <span class="atl-arm" aria-hidden="true"></span>
        <div class="atl-card">
          <span class="atl-date">${esc(item.date)}</span>
          <strong class="atl-title">${esc(item.title)}</strong>
          ${item.subtitle ? `<span class="atl-sub">${esc(item.subtitle)}</span>` : ''}
        </div>
      </li>`;
    }).join('')}
  </ol>`;
}

/**
 * Compact awards list with minimal vertical gaps for quick scanning.
 */
export function compactAwardsList(awards) {
  return `<ul class="awards-compact">
    ${awards.map(a => `<li class="award-row reveal">
      <span class="award-year">${esc(a.year)}</span>
      <div class="award-main">
        <strong>${esc(a.title)}</strong>
        ${a.organization ? `<span class="award-org">${esc(a.organization)}</span>` : ''}
      </div>
    </li>`).join('')}
  </ul>`;
}

/**
 * Clean divider timeline for Books & News lists.
 */
export function simpleTimeline(rows) {
  return `<ul class="tl">${rows.map(r => `<li class="reveal"><span class="y">${esc(r.date)}</span><div><strong>${esc(r.title)}</strong>${r.subtitle ? `<span>${esc(r.subtitle)}</span>` : ''}</div></li>`).join('')}</ul>`;
}

export function themeMotifSvg(slug) {
  const motifs = {
    'organic-solar-cells': `<svg class="theme-motif" viewBox="0 0 120 56" fill="none" aria-hidden="true">
      <circle cx="22" cy="28" r="10" stroke="var(--accent-solar)" stroke-width="2"/>
      <path d="M36 28 H66 M66 28 L60 22 M66 28 L60 34" stroke="var(--accent-cyan)" stroke-width="2" stroke-linecap="round"/>
      <rect x="74" y="14" width="32" height="28" rx="4" stroke="var(--accent-indigo)" stroke-width="2"/>
      <text x="80" y="32" font-family="IBM Plex Mono" font-size="11" fill="var(--ink)">D–π–A</text>
    </svg>`,
    'perovskite-hole-transport': `<svg class="theme-motif" viewBox="0 0 120 56" fill="none" aria-hidden="true">
      <polygon points="34,8 52,28 34,48 16,28" stroke="var(--accent-indigo)" stroke-width="2"/>
      <line x1="16" y1="28" x2="52" y2="28" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="34" cy="28" r="4" fill="var(--accent-solar)"/>
      <path d="M62 28 H104 M98 22 L104 28 L98 34" stroke="var(--accent-cyan)" stroke-width="2" stroke-linecap="round"/>
      <text x="64" y="18" font-family="IBM Plex Mono" font-size="10" fill="var(--mute)">h⁺ HTM</text>
    </svg>`,
    'photoredox-catalysis': `<svg class="theme-motif" viewBox="0 0 120 56" fill="none" aria-hidden="true">
      <circle cx="48" cy="28" r="18" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="28 8"/>
      <path d="M12 16 L24 22 L18 28 L28 34" stroke="var(--accent-solar)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="39" y="32" font-family="IBM Plex Mono" font-size="11" fill="var(--ink)">hν</text>
      <path d="M74 28 H104 M98 22 L104 28 L98 34" stroke="var(--accent-indigo)" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    'dyes-and-sensors': `<svg class="theme-motif" viewBox="0 0 120 56" fill="none" aria-hidden="true">
      <polygon points="24,18 38,26 38,40 24,48 10,40 10,26" stroke="var(--accent-cyan)" stroke-width="2"/>
      <polygon points="56,18 70,26 70,40 56,48 42,40 42,26" stroke="var(--accent-cyan)" stroke-width="2"/>
      <circle cx="40" cy="20" r="5" fill="var(--accent-solar)"/>
      <path d="M78 32 Q90 12 104 32" stroke="var(--accent-cyan)" stroke-width="2" fill="none"/>
      <text x="80" y="46" font-family="IBM Plex Mono" font-size="10" fill="var(--accent-cyan)">λ_em</text>
    </svg>`,
    nanohoops: `<svg class="theme-motif" viewBox="0 0 120 56" fill="none" aria-hidden="true">
      <ellipse cx="48" cy="28" rx="30" ry="14" stroke="var(--accent-indigo)" stroke-width="2.2"/>
      <ellipse cx="48" cy="28" rx="22" ry="9" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="18" cy="28" r="3" fill="var(--accent-solar)"/>
      <circle cx="78" cy="28" r="3" fill="var(--accent-cyan)"/>
      <text x="86" y="32" font-family="IBM Plex Mono" font-size="10" fill="var(--mute)">[n]CPP</text>
    </svg>`
  };
  return motifs[slug] || '';
}

export function renderMol3DWidget(moleculesData, initialId, { showSwitcher = true, compact = false } = {}) {
  const { molecules, switcherOrder, shortLabels } = moleculesData;
  const m = molecules[initialId] || molecules.bodipy || Object.values(molecules)[0];
  const ids = (switcherOrder || Object.keys(molecules)).filter(id => molecules[id]);

  return `<div class="mol-stage${compact ? ' is-compact' : ''}" data-mol-widget data-default-mol="${esc(m.id)}">
    <div class="mol-hud-top">
      <div class="mol-meta">
        <span class="mol-badge" data-mol-badge>${esc(m.badge)}</span>
        <strong class="mol-name" data-mol-name>${esc(m.name)}</strong>
        <span class="mol-formula" data-mol-formula>${esc(m.subtitle)} · <code>${esc(m.formula)}</code></span>
      </div>
      <div class="mol-controls">
        <button type="button" class="mol-ctrl is-on" data-mol-orbit aria-pressed="true" title="Toggle π-orbital cloud">π-Orbital</button>
        <button type="button" class="mol-ctrl is-on" data-mol-spin aria-pressed="true" title="Toggle auto-rotation">Spin</button>
        <button type="button" class="mol-ctrl" data-mol-reset title="Reset 3D orientation">Reset</button>
      </div>
    </div>

    <div class="mol-viewport">
      <svg class="mol-poster" viewBox="0 0 420 290" fill="none" role="img" aria-label="Interactive 3D molecular structure of ${esc(m.name)}">
        <defs>
          <radialGradient id="pi-glow" cx="50%" cy="48%" r="44%">
            <stop offset="0%" stop-color="var(--accent-cyan)" stop-opacity="0.28"/>
            <stop offset="55%" stop-color="var(--accent-indigo)" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="var(--accent-indigo)" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="210" cy="145" r="118" fill="url(#pi-glow)"/>
        <g stroke="var(--ink)" stroke-opacity="0.72" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="150,92 192,116 192,164 150,188 108,164 108,116"/>
          <polygon points="270,92 312,116 312,164 270,188 228,164 228,116"/>
          <line x1="192" y1="116" x2="228" y2="116"/>
          <line x1="192" y1="164" x2="228" y2="164"/>
          <line x1="210" y1="84" x2="210" y2="54" stroke="var(--accent-cyan)"/>
          <line x1="210" y1="196" x2="210" y2="236"/>
        </g>
        <circle cx="210" cy="96" r="8" fill="var(--accent-solar)"/>
        <circle cx="192" cy="116" r="6" fill="var(--accent-indigo)"/>
        <circle cx="228" cy="116" r="6" fill="var(--accent-indigo)"/>
        <circle cx="210" cy="54" r="7" fill="var(--accent-cyan)"/>
        <circle cx="210" cy="236" r="6" fill="var(--accent-cyan)"/>
      </svg>
      <canvas class="mol-canvas" data-mol3d="${esc(m.id)}" aria-label="Interactive 3D rotatable molecule canvas: drag to orbit"></canvas>
      <div class="mol-tooltip" data-mol-tooltip hidden></div>
      <div class="mol-hint mono">Drag to rotate · Hover atoms</div>
    </div>

    ${showSwitcher ? `<div class="mol-switcher" role="tablist" aria-label="Select research molecule">
      ${ids.map((id, i) => `<button type="button" role="tab" class="mol-tab${id === m.id ? ' is-active' : ''}" aria-selected="${id === m.id}" data-mol-pick="${esc(id)}">${esc(shortLabels?.[id] || molecules[id].name)}</button>`).join('')}
    </div>` : ''}
  </div>`;
}

export function pageCrumb(trail) {
  return `<nav class="crumb" aria-label="Breadcrumb">${trail.map((t, i) =>
    i < trail.length - 1 ? `<a href="${esc(t.path)}">${esc(t.name)}</a>` : `<span aria-current="page">${esc(t.name)}</span>`
  ).join(' / ')}</nav>`;
}

export function subHeader(trail, heading, lead, bgKey = 'default') {
  return `<div class="sub-hero has-bg">${renderSubHeroBg(bgKey)}<div class="wrap">${pageCrumb(trail)}<h1>${esc(heading)}</h1><p class="lead">${esc(lead)}</p></div></div>`;
}
