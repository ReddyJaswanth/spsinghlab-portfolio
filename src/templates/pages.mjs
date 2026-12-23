import { SITE, RESEARCH_THEMES, CITED_PUBS, JOURNAL_COVERS, PEOPLE, PI_DATA, NEWS, MEDIA, GALLERY, COLLABORATORS } from '../data/lab.mjs';
import { ALL_PUBS } from '../data/publications.mjs';
import { MOLECULES } from '../data/molecules.mjs';

const esc = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const ini = n => n.replace(/^Dr\.\s*/, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const wix = (id, w, h) => `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_82/${id}`;
const extBtn = (u, t, primary = false) => `<a class="btn${primary ? ' p' : ''}" href="${u}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`;

function makeBibtex(p) {
  const first = (p.t || '').split(/\s+/)[0].replace(/[^a-zA-Z]/g, '') || 'Paper';
  const authors = p.a && p.a.length ? p.a.join(' and ') : 'Singh, Surya Prakash';
  const doi = (p.u || '').replace(/^https?:\/\/doi\.org\//i, '');
  return `@article{Singh${p.y}_${first},\n  author = {${authors}},\n  title = {${p.t}},\n  journal = {${p.v}},\n  year = {${p.y}},\n  doi = {${doi}}\n}`;
}

function formatAuthors(arr) {
  if (!arr || !arr.length) return '';
  const list = arr.length > 7
    ? [...arr.slice(0, 5), '…', arr[arr.length - 1]]
    : arr;
  return list.map(name => name.includes('Surya Prakash Singh') ? `<strong>${esc(name)}</strong>` : esc(name)).join(', ');
}

function personCard([name, role, id]) {
  return `<article class="person reveal">
    <div class="avatar-wrap">
      <img class="photo" width="320" height="320" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous"
        src="${wix(id, 360, 360)}"
        srcset="${wix(id, 240, 240)} 240w, ${wix(id, 480, 480)} 480w"
        sizes="(max-width: 600px) 45vw, 220px"
        alt="${esc(name)}" data-initials="${ini(name)}">
    </div>
    <h3>${esc(name)}</h3>
    <p>${esc(role)}</p>
  </article>`;
}

export function pubRow(p) {
  const tags = (p.th || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
  const oaBadge = p.oa ? '<span class="tag tag-oa">Open access</span>' : '';
  const citedBadge = p.c > 0 ? `<span class="tag tag-cited">Cited by ${p.c}</span>` : '';
  const authorsHtml = p.a && p.a.length ? `<div class="pub-authors">${formatAuthors(p.a)}</div>` : '';
  const bib = esc(makeBibtex(p));

  return `<article class="pub" data-year="${p.y}" data-cited="${p.c || 0}" data-topics="${esc((p.th || []).join('; '))}" data-search="${esc((p.t + ' ' + p.v + ' ' + (p.a || []).join(' ')).toLowerCase())}">
    <span class="y">${p.y}</span>
    <div class="pub-body">
      <h3>${esc(p.t)}</h3>
      ${authorsHtml}
      <p class="pub-meta"><em>${esc(p.v)}</em><span class="pub-tags">${citedBadge}${oaBadge}${tags}</span></p>
    </div>
    <div class="pub-actions">
      <button type="button" class="pub-btn copy-bib" data-bib="${bib}" aria-label="Copy BibTeX citation">BibTeX</button>
      <a class="pub-btn" href="${p.u}" target="_blank" rel="noopener noreferrer">DOI ↗</a>
    </div>
  </article>`;
}

function timeline(rows) {
  return `<ul class="tl">${rows.map(r => `<li><span class="y">${esc(r[0])}</span><div><strong>${esc(r[1])}</strong><span>${esc(r[2] || '')}</span></div></li>`).join('')}</ul>`;
}

function themeMotifSvg(slug) {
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
    'nanohoops': `<svg class="theme-motif" viewBox="0 0 120 56" fill="none" aria-hidden="true">
      <ellipse cx="48" cy="28" rx="30" ry="14" stroke="var(--accent-indigo)" stroke-width="2.2"/>
      <ellipse cx="48" cy="28" rx="22" ry="9" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="18" cy="28" r="3" fill="var(--accent-solar)"/>
      <circle cx="78" cy="28" r="3" fill="var(--accent-cyan)"/>
      <text x="86" y="32" font-family="IBM Plex Mono" font-size="10" fill="var(--mute)">[n]CPP</text>
    </svg>`
  };
  return motifs[slug] || '';
}

function renderMol3DWidget(initialId, { showSwitcher = true, compact = false } = {}) {
  const m = MOLECULES[initialId] || MOLECULES.bodipy;
  const switcherIds = ['bodipy', 'dpa-sensitizer', 'dbc-pyrene', 'nanohoop', 'perovskite'];

  return `<div class="mol-stage${compact ? ' is-compact' : ''}" data-mol-widget data-default-mol="${m.id}">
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
      <canvas class="mol-canvas" data-mol3d="${m.id}" aria-label="Interactive 3D rotatable molecule canvas: drag to orbit"></canvas>
      <div class="mol-tooltip" data-mol-tooltip hidden></div>
      <div class="mol-hint mono">Drag to rotate · Hover atoms</div>
    </div>

    ${showSwitcher ? `<div class="mol-switcher" role="tablist" aria-label="Select research molecule">
      ${switcherIds.map((id, i) => {
        const shortLabel = {
          bodipy: 'BODIPY',
          'dpa-sensitizer': 'D–π–A Solar',
          'dbc-pyrene': 'DBC–Pyrene',
          nanohoop: '[8]Nanohoop',
          perovskite: 'CsPbBr₃'
        }[id];
        return `<button type="button" role="tab" class="mol-tab${i === 0 ? ' is-active' : ''}" aria-selected="${i === 0}" data-mol-pick="${id}">${shortLabel}</button>`;
      }).join('')}
    </div>` : ''}
  </div>`;
}

function pageCrumb(trail) {
  return `<nav class="crumb" aria-label="Breadcrumb">${trail.map((t, i) =>
    i < trail.length - 1 ? `<a href="${t.path}">${esc(t.name)}</a>` : `<span aria-current="page">${esc(t.name)}</span>`
  ).join(' / ')}</nav>`;
}

function subHeader(trail, heading, lead) {
  return `<div class="sub-hero"><div class="wrap">${pageCrumb(trail)}<h1>${heading}</h1><p class="lead">${lead}</p></div></div>`;
}

export function renderHome() {
  return `<section class="hero has-bg">
    <div class="bg-chem bg-hero" aria-hidden="true">
      <svg class="bg-svg bg-hero-svg" viewBox="0 0 1200 640" fill="none">
        <g class="orb-spin-slow" style="transform-origin: 900px 300px">
          <circle cx="900" cy="300" r="210" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="10 14"/>
          <circle cx="900" cy="300" r="155" stroke="var(--accent-violet)" stroke-width="1.6" stroke-dasharray="4 10"/>
          <polygon points="900,150 1030,225 1030,375 900,450 770,375 770,225" stroke="var(--accent-cyan)" stroke-width="2"/>
        </g>
        <g class="orb-float">
          <polygon points="160,110 218,144 218,210 160,244 102,210 102,144" stroke="var(--accent-indigo)" stroke-width="2"/>
          <polygon points="218,210 276,244 276,310 218,344 160,310 160,244" stroke="var(--accent-cyan)" stroke-width="1.8"/>
          <line x1="276" y1="244" x2="342" y2="206" stroke="var(--accent-solar)" stroke-width="2"/>
          <circle cx="342" cy="206" r="6" fill="var(--accent-solar)"/>
          <circle cx="160" cy="110" r="5" fill="var(--accent-cyan)"/>
        </g>
        <path class="wave-drift" d="M-40 520 Q 180 450 380 510 T 820 490 T 1240 530" stroke="var(--accent-rose)" stroke-width="2"/>
      </svg>
    </div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <div class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span>CSIR–IICT · Polymers &amp; Functional Materials · Hyderabad</div>
        <h1>Organic Synthesis &amp; Catalysis Lab</h1>
        <p class="hero-lead">Molecular design of functional π-conjugated materials for photovoltaics, photoredox catalysis and bioimaging.</p>
        <div class="btns">
          <a class="btn p" href="/research/">Explore our research</a>
          <a class="btn" href="/publications/">255 Publications</a>
          <a class="btn ghost" href="/join/">Join the group</a>
        </div>
        <div class="hero-highlights">
          <a href="/research/"><strong>20+ yrs</strong> Light-harvesting research</a>
          <a href="/pi/"><strong>19</strong> Sponsored projects</a>
          <a href="/people/"><strong>16</strong> PhD graduates</a>
          <a href="/research/dyes-and-sensors/"><strong>TCI</strong> BODIPY Licence</a>
        </div>
      </div>
      <div class="hero-visual">
        ${renderMol3DWidget('bodipy', { showSwitcher: true })}
      </div>
    </div>
  </section>

  <section class="stats" aria-label="Laboratory impact metrics">
    <div class="wrap stats-grid">
      ${SITE.stats.map(s => `<div class="stat-cell"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}
    </div>
  </section>

  <section class="journal-strip" aria-label="Selected journals where the group publishes">
    <div class="wrap journal-inner">
      <span class="mono journal-label">Published in</span>
      <div class="journal-marquee">
        <div class="journal-track">
          <div class="journal-group">${SITE.journals.map(j => `<span class="journal-chip">${esc(j)}</span>`).join('')}</div>
          <div class="journal-group" aria-hidden="true">${SITE.journals.map(j => `<span class="journal-chip">${esc(j)}</span>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block has-bg">
    <div class="bg-chem bg-research" aria-hidden="true">
      <svg class="bg-svg bg-res-svg" viewBox="0 0 1200 720" fill="none">
        <g class="orb-spin-rev" style="transform-origin: 180px 220px">
          <ellipse cx="180" cy="220" rx="140" ry="62" transform="rotate(-18 180 220)" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="16 12"/>
          <ellipse cx="180" cy="220" rx="108" ry="44" transform="rotate(24 180 220)" stroke="var(--accent-indigo)" stroke-width="1.6"/>
        </g>
        <g class="orb-float-alt">
          <polygon points="1030,120 1090,155 1090,225 1030,260 970,225 970,155" stroke="var(--accent-solar)" stroke-width="2"/>
          <polygon points="1090,225 1150,260 1150,330 1090,365 1030,330 1030,260" stroke="var(--accent-cyan)" stroke-width="1.8"/>
          <circle cx="970" cy="155" r="5.5" fill="var(--accent-rose)"/>
        </g>
      </svg>
    </div>
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">Research · Overview</div>
          <h2>Light-harvesting molecules, from design to device</h2>
        </div>
        <a class="more" href="/research/">Full research overview →</a>
      </div>

      <div class="pathway-card reveal">
        <div class="pathway-head">
          <span class="mono">Photophysics &amp; Molecular Design</span>
          <h3>Photon excitation, charge separation, and selective bond formation</h3>
        </div>
        <p class="muted-p">${esc(SITE.overviewParagraphs[0])} ${esc(SITE.overviewParagraphs[1])}</p>
        <div class="pathway-steps" role="tablist" aria-label="Molecular photophysics workflow">
          <button type="button" role="tab" aria-selected="true" class="p-step is-active" data-pathway-step="0">
            <span class="p-num">01</span>
            <strong>Chromophore Synthesis</strong>
            <p>Tailored D–π–A dyes, BODIPY cores, strained nanohoops &amp; heterocycles</p>
          </button>
          <div class="p-arrow" aria-hidden="true"><svg viewBox="0 0 40 16" fill="none"><path d="M2 8 H36 M30 2 L36 8 L30 14" stroke="var(--accent-cyan)" stroke-width="2" stroke-linecap="round"/></svg></div>
          <button type="button" role="tab" aria-selected="false" class="p-step" data-pathway-step="1">
            <span class="p-num">02</span>
            <strong>Excited-State Control</strong>
            <p>TD-DFT energy alignment, HOMO–LUMO tuning &amp; Lewis-basic passivation</p>
          </button>
          <div class="p-arrow" aria-hidden="true"><svg viewBox="0 0 40 16" fill="none"><path d="M2 8 H36 M30 2 L36 8 L30 14" stroke="var(--accent-solar)" stroke-width="2" stroke-linecap="round"/></svg></div>
          <button type="button" role="tab" aria-selected="false" class="p-step" data-pathway-step="2">
            <span class="p-num">03</span>
            <strong>Devices, Catalysis &amp; Probes</strong>
            <p>34% indoor photovoltaics, ~25% perovskite cells &amp; mitochondrial imaging</p>
          </button>
        </div>
        <div class="pathway-detail" data-pathway-panel aria-live="polite">
          <span class="mono" data-pathway-kicker>Step 01 · Synthetic Design</span>
          <p data-pathway-text>Direct C–H arylation, metal-free visible-light couplings, and ring-closing macrocyclisations build π-conjugated donors, acceptors, BODIPY cores, and [n]cycloparaphenylene hoops with minimal toxic byproducts.</p>
          <a class="more" data-pathway-link href="/research/organic-solar-cells/">Explore D–π–A &amp; acceptor synthesis →</a>
        </div>
      </div>

      <div class="research-sub">
        <div class="research-sub-head">
          <div class="mono">Areas currently working on</div>
          <h3>Five themes, one thread: π-conjugated molecules with a purpose</h3>
        </div>
        <div class="areas">
          ${RESEARCH_THEMES.map(r => `<a class="area reveal" href="/research/${r.slug}/">
            <div class="area-top">
              <span class="mono">${esc(r.num)} · ${esc(r.category)}</span>
              <span class="area-metric">${esc(r.metric)}</span>
            </div>
            <div class="area-body">
              <h3>${esc(r.title)}</h3>
              <p>${esc(r.summary)}</p>
            </div>
            <div class="area-foot">
              ${themeMotifSvg(r.slug)}
              <span class="area-cta mono">Explore →</span>
            </div>
          </a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block alt-band has-bg">
    <div class="bg-chem bg-spectrum" aria-hidden="true">
      <svg class="bg-svg bg-spec-svg" viewBox="0 0 1200 420" fill="none">
        <path class="wave-drift" d="M0 380 C 180 380 250 365 340 315 C 410 275 460 230 520 230 C 580 230 640 345 740 365 C 850 382 940 310 1020 310 C 1090 310 1130 375 1200 380" stroke="var(--accent-cyan)" stroke-width="1.4"/>
        <path class="wave-drift-slow" d="M0 395 C 210 395 300 370 390 330 C 470 295 530 260 590 260 C 650 260 720 375 840 385 C 960 392 1050 335 1200 390" stroke="var(--accent-solar)" stroke-width="1.1" stroke-dasharray="6 8"/>
      </svg>
    </div>
    <div class="wrap pi">
      <div class="portrait-frame reveal">
        <img src="${SITE.legacyAssetHost}images/pi/office-portrait-720.webp" width="340" height="425" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="Dr. Surya Prakash Singh at CSIR-IICT" data-initials="SP">
      </div>
      <div class="pi-copy reveal">
        <div class="mono">Principal Investigator</div>
        <h2>${SITE.piName}</h2>
        <div class="mono pi-role">Senior Principal Scientist (Scientist-F) · Department of Polymers &amp; Functional Materials, CSIR–IICT</div>
        <p>Dr. Singh received his PhD from the University of Allahabad in 2005 and held research and faculty appointments at Nagoya Institute of Technology, Osaka University and Japan’s National Institute for Materials Science (NIMS), Tsukuba, before joining CSIR–IICT in 2011.</p>
        <ul class="pill-list">
          <li>Elected Fellow (FNASc), National Academy of Sciences, India (2026)</li>
          <li>MRSI Medal (2025) · INSA Distinguished Lecture Fellowship (2025 — first from CSIR–IICT)</li>
          <li>CRSI Bronze Medal (2024) · Fellow, Royal Society of Chemistry (2021)</li>
        </ul>
        <div class="btns">
          <a class="btn p" href="/pi/">Full profile</a>
          ${extBtn(SITE.scholar, 'Google Scholar')}
          ${extBtn(SITE.orcid, 'ORCID')}
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block">
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">Publications</div>
          <h2>Recent peer-reviewed papers</h2>
        </div>
        <a class="more" href="/publications/">All 255 publications →</a>
      </div>
      <div class="pub-list">
        ${ALL_PUBS.slice(0, 5).map(pubRow).join('')}
      </div>
    </div>
  </section>

  <section class="sec-block alt-band">
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">People</div>
          <h2>The research group</h2>
        </div>
        <a class="more" href="/people/">All 16 members &amp; 16 alumni →</a>
      </div>
      <div class="team">
        ${PEOPLE.faculty.concat(PEOPLE.phd).map(personCard).join('')}
      </div>
    </div>
  </section>

  <section class="sec-block has-bg">
    <div class="bg-chem bg-nodes" aria-hidden="true">
      <svg class="bg-svg bg-nodes-svg" viewBox="0 0 1200 460" fill="none">
        <g class="orb-float">
          <circle cx="140" cy="110" r="68" stroke="var(--accent-violet)" stroke-width="1.8" stroke-dasharray="6 10"/>
          <circle cx="1050" cy="320" r="88" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="12 12"/>
          <line x1="140" y1="110" x2="290" y2="170" stroke="var(--accent-indigo)" stroke-width="1.5"/>
          <circle cx="290" cy="170" r="5" fill="var(--accent-cyan)"/>
          <circle cx="1050" cy="320" r="5" fill="var(--accent-rose)"/>
        </g>
      </svg>
    </div>
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">News &amp; Media</div>
          <h2>Latest highlights &amp; press articles</h2>
        </div>
        <a class="more" href="/news/">All news &amp; 7 press articles →</a>
      </div>
      <div class="inst">
        ${NEWS.slice(0, 3).map(n => `<article class="card news-card reveal">
          <div>
            <div class="mono">${esc(n.date)} · ${esc(n.kind)}</div>
            <h3><a class="news-title-link" href="/news/${n.slug}/">${esc(n.title)}</a></h3>
            <p>${esc(n.summary)}</p>
          </div>
          <div class="news-links">
            ${(n.links || []).map(l => l.internal
              ? `<a class="pub-btn" href="${l.url}">${esc(l.label)} →</a>`
              : `<a class="pub-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
            ).join('')}
            <a class="pub-btn" href="/news/${n.slug}/">Details →</a>
          </div>
        </article>`).join('')}
      </div>
      <div class="media-bar">
        <span class="mono">Press articles</span>
        <div class="media-bar-links">
          ${MEDIA.slice(0, 5).map(m => `<a href="${m[4]}" target="_blank" rel="noopener noreferrer">${esc(m[1])}: ${esc(m[2])} ↗</a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block alt-band">
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">Gallery</div>
          <h2>Life in the lab</h2>
        </div>
        <a class="more" href="/gallery/">View full gallery →</a>
      </div>
      <div class="strip gal">
        ${GALLERY.flatMap(g => g[1]).slice(0, 6).map(([id, cap]) => `<figure class="reveal" data-id="${id}" data-c="${esc(cap)}" tabindex="0" role="button" aria-label="View photo: ${esc(cap)}">
          <img width="400" height="300" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" src="${wix(id, 400, 300)}" alt="${esc(cap)}" data-initials="•">
        </figure>`).join('')}
      </div>
    </div>
  </section>

  <section class="cta-band has-bg">
    <div class="bg-chem bg-cta" aria-hidden="true">
      <svg class="bg-svg bg-cta-svg" viewBox="0 0 1200 380" fill="none">
        <g class="orb-spin-slow" style="transform-origin: 1020px 190px">
          <polygon points="1020,60 1132,125 1132,255 1020,320 908,255 908,125" stroke="#14f1c9" stroke-width="2"/>
          <circle cx="1020" cy="190" r="145" stroke="#7c8cff" stroke-width="1.6" stroke-dasharray="12 12"/>
        </g>
        <path class="wave-drift" d="M-40 310 Q 260 220 560 285 T 1240 245" stroke="#ffbe55" stroke-width="1.8"/>
      </svg>
    </div>
    <div class="wrap join-grid">
      <div>
        <div class="mono">Join us</div>
        <h2>PhD, postdoctoral and project enquiries are welcome.</h2>
        <p class="cta-lead">We welcome PhD applicants (via AcSIR), postdoctoral researchers and industry partners interested in developing new molecules for light, energy and sensing applications.</p>
        <div class="btns">
          <a class="btn p" href="mailto:${SITE.mail}">Email the PI</a>
          <a class="btn" href="/join/">Openings &amp; collaborations</a>
        </div>
      </div>
      <ul class="roles">
        <li><b>PhD students (AcSIR)</b><span>Enquire</span></li>
        <li><b>Postdoctoral fellows (NPDF / RA)</b><span>Enquire</span></li>
        <li><b>Project positions</b><span>Via CSIR–IICT</span></li>
        <li><b>Collaborations &amp; synthesis</b><span>Open</span></li>
      </ul>
    </div>
  </section>`;
}

export function renderResearchOverview() {
  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'Research', path: '/research/' }],
    'Functional π-conjugated materials',
    `${SITE.tagline} Synthesis, spectroscopy and computation connect molecular structure to optical, electronic and redox behaviour.`)}
  <section class="sec-wrap"><div class="wrap">
    <div class="card">
      <div class="mono">Overview</div>
      ${SITE.overviewParagraphs.map(p => `<p class="detail-p">${esc(p)}</p>`).join('')}
    </div>
    <div class="big" style="margin-top:28px">
      <div><strong>173</strong><span>solar &amp; energy papers</span></div>
      <div><strong>48</strong><span>catalysis &amp; synthesis</span></div>
      <div><strong>102</strong><span>dyes &amp; sensing</span></div>
      <div><strong>3</strong><span>nanohoops &amp; macrocycles</span></div>
    </div>
    <div class="sec">
      ${RESEARCH_THEMES.map(r => `<article class="prog reveal">
        <div class="prog-side">
          <div class="mono">Area ${esc(r.num)} · ${esc(r.category)}</div>
          <h3>${esc(r.title)}</h3>
          <div class="prog-badge">${esc(r.metric)} · ${esc(r.wavelength)}</div>
          <div class="btns"><a class="btn" href="/research/${r.slug}/">Explore theme →</a></div>
        </div>
        <div class="prog-main">
          <p>${esc(r.summary)}</p>
          <h4>Significance</h4>
          <p>${esc(r.significance)}</p>
          <h4>Key result</h4>
          <p>${esc(r.keyResult)}</p>
          <div class="tag-row">${r.tags.slice(0, 6).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
      </article>`).join('')}
    </div>
    <div class="sec">
      <h2>Technology transfer</h2>
      <div class="card">
        <div class="mono">Licensing · Tokyo Chemical Industry (TCI), Japan</div>
        <h3>BODIPY fluorophores for mitochondrial tracking</h3>
        <p>Probes developed in the group were licensed to Tokyo Chemical Industry, Japan, under a non-exclusive technology licence.</p>
      </div>
    </div>
  </div></section>`;
}

export function renderResearchDetail(theme) {
  const others = RESEARCH_THEMES.filter(x => x.slug !== theme.slug);
  const byDoi = new Map(ALL_PUBS.map(p => [p.u.replace(/^https?:\/\/doi\.org\//i, '').toLowerCase(), p]));
  const selectedPapers = (theme.paperDois || []).map(d => byDoi.get(d.toLowerCase())).filter(Boolean);

  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research/' }, { name: theme.title, path: `/research/${theme.slug}/` }],
    theme.title,
    theme.summary
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="grid2 theme-hero-split">
      <div>
        <div class="card">
          <div class="mono">Overview</div>
          ${theme.overview.map(p => `<p class="detail-p">${esc(p)}</p>`).join('')}
          <div class="mono" style="margin-top:22px">Significance</div>
          <p class="detail-p">${esc(theme.significance)}</p>
        </div>
        <div class="card" style="margin-top:20px">
          <div class="mono">Scientific Approach</div>
          <ul class="clean-list">${theme.approach.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
          <div class="mono" style="margin-top:22px">Current Work</div>
          <p class="detail-p">${esc(theme.currentWork)}</p>
        </div>
      </div>
      <div>
        ${renderMol3DWidget(theme.molId, { showSwitcher: false, compact: true })}
        <div class="card" style="margin-top:20px">
          <div class="mono">Materials &amp; Techniques</div>
          <div class="tag-row" style="margin-top:12px">${theme.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <div class="mono" style="margin-top:22px">Collaborators &amp; Co-authors</div>
          <p class="detail-p">${esc(theme.coauthors)}</p>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="head">
        <div>
          <div class="mono">Related Publications</div>
          <h2>Selected papers in this area</h2>
        </div>
        <a class="more" href="/publications/">View all 255 papers →</a>
      </div>
      <div class="pub-list">
        ${selectedPapers.map(pubRow).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>All research areas</h2>
      <div class="grid3">
        ${others.map(x => `<a class="card card-link" href="/research/${x.slug}/"><div class="mono">Area ${esc(x.num)} · ${esc(x.category)}</div><h3>${esc(x.title)}</h3><p>${esc(x.metric)}</p></a>`).join('')}
      </div>
    </div>
  </div></section>`;
}

export function renderPi() {
  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'Principal Investigator', path: '/pi/' }],
    SITE.piName,
    'Senior Principal Scientist (Scientist-F), Department of Polymers & Functional Materials, CSIR–Indian Institute of Chemical Technology, Hyderabad.')}
  <section class="sec-wrap"><div class="wrap">
    <div class="pi2">
      <div>
        <div class="portrait-frame">
          <img src="${SITE.legacyAssetHost}images/pi/office-desk.webp" width="320" height="400" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="Dr. Surya Prakash Singh in his office at CSIR-IICT" data-initials="SP">
        </div>
        <div class="portrait-frame" style="margin-top:16px;aspect-ratio:4/3">
          <img src="${SITE.legacyAssetHost}images/pi/awards-cabinet.webp" width="320" height="240" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="Dr. Singh beside his awards and honours" data-initials="SP">
        </div>
        <div class="card" style="margin-top:16px">
          <div class="mono">Contact</div>
          <p style="margin-top:10px">${SITE.addr.map(esc).join('<br>')}<br><a href="mailto:${SITE.mail}">${SITE.mail}</a><br>${SITE.phone}</p>
        </div>
      </div>
      <div>
        <div class="mono">Biography</div>
        <p class="bio-lead">Dr. Surya Prakash Singh is a Senior Principal Scientist in the Department of Polymers and Functional Materials at CSIR–Indian Institute of Chemical Technology (IICT), Hyderabad, and a Fellow of the Royal Society of Chemistry. He received his PhD in chemistry (catalysis) from the University of Allahabad in 2005, having previously earned BSc and MSc degrees in organic chemistry from Purvanchal University, Jaunpur.</p>
        <p class="muted-p">Following a research associateship at CSIR–IICT, he spent five years in Japan as a postdoctoral fellow at Nagoya Institute of Technology (2006–2008), Assistant Professor in the Department of Applied Chemistry at Osaka University (2008–2010), and researcher in the Photovoltaic Materials Unit of the National Institute for Materials Science (NIMS), Tsukuba (2010–2011). He joined CSIR–IICT as a Scientist in 2011, and in 2015–16 was a BASE Fellow at the Center for Polymers and Organic Solids, University of California, Santa Barbara.</p>
        <p class="muted-p">His research spans the design and synthesis of light-harvesting molecules for dye-sensitized, organic and perovskite solar cells, hole-transport and electron-acceptor materials, photoredox catalysis, and fluorescent dyes for industrial and biological applications. He has co-authored more than 250 research articles, holds eight patents, edited the volume <em>Light Harvesting Nanomaterials</em> (Bentham Science, 2015), and has led or co-led nineteen sponsored research projects.</p>
        <p class="muted-p">In 2025 he became the first researcher from CSIR–IICT and Hyderabad to receive the INSA Distinguished Lecture Fellowship, and was awarded the MRSI Medal. In 2026 he was elected a Fellow of the National Academy of Sciences, India.</p>
        <div class="btns">
          ${extBtn(SITE.scholar, 'Google Scholar', true)}
          ${extBtn(SITE.orcid, 'ORCID')}
          ${extBtn(SITE.iict, 'CSIR-IICT')}
        </div>
        <div class="big big-5" style="margin-top:28px">
          <div><strong>255</strong><span>publications</span></div>
          <div><strong>11,000</strong><span>citations (5,178 since 2021)</span></div>
          <div><strong>49</strong><span>h-index (35 since 2021)</span></div>
          <div><strong>281</strong><span>i10-index (161 since 2021)</span></div>
          <div><strong>16</strong><span>PhDs mentored</span></div>
        </div>
        <p class="count">Citation metrics from Google Scholar as of October 2026.</p>
      </div>
    </div>

    <div class="sec"><h2>Education</h2>${timeline(PI_DATA.education)}</div>
    <div class="sec"><h2>Career</h2>${timeline(PI_DATA.career)}</div>
    <div class="sec"><h2>Honours &amp; awards</h2>${timeline(PI_DATA.honours)}</div>
    <div class="sec">
      <h2>Editorial service &amp; professional memberships</h2>
      <div class="grid2">
        <div class="card"><div class="mono">Editorial &amp; Review Service</div><ul class="clean-list">${PI_DATA.service.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="card"><div class="mono">Professional Memberships</div><ul class="clean-list">${PI_DATA.memberships.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
    </div>
    <div class="sec">
      <h2>Patent applications (8)</h2>
      <div class="tw"><table class="tbl"><thead><tr><th>Title</th><th>Inventors</th><th>Jurisdiction</th><th>Number</th></tr></thead><tbody>${PI_DATA.patents.map(p => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td><td>${esc(p[2])}</td><td><code>${esc(p[3])}</code></td></tr>`).join('')}</tbody></table></div>
    </div>
    <div class="sec">
      <h2>Books &amp; book chapters</h2>
      ${timeline(PI_DATA.books)}
    </div>
    <div class="sec">
      <h2>Sponsored research &amp; technology transfer</h2>
      <p class="count" style="margin:0 0 18px">19 sponsored projects funded by CSIR, DST, BRNS, MNRE, international consortia and industry; ten are highlighted.</p>
      <div class="tw"><table class="tbl"><thead><tr><th>Project</th><th>Funder / partner</th><th>Role</th></tr></thead><tbody>${PI_DATA.projects.map(p => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`).join('')}</tbody></table></div>
    </div>
    <div class="sec">
      <h2>In the media</h2>
      <div class="tw"><table class="tbl"><thead><tr><th>Date</th><th>Outlet</th><th>Story</th></tr></thead><tbody>${MEDIA.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td><td><a href="${m[4]}" target="_blank" rel="noopener noreferrer"><strong>${esc(m[2])} ↗</strong></a><br><span class="muted-p">${esc(m[3])}</span></td></tr>`).join('')}</tbody></table></div>
    </div>
  </div></section>`;
}

function renderYearlyChart() {
  const counts = {};
  for (const p of ALL_PUBS) counts[p.y] = (counts[p.y] || 0) + 1;
  const years = Object.keys(counts).map(Number).sort((a, b) => a - b);
  const maxVal = Math.max(...Object.values(counts));
  const barW = 20;
  const gap = 8;
  const chartW = years.length * (barW + gap);
  const chartH = 120;

  return `<svg class="pub-chart-svg" viewBox="0 0 ${chartW} ${chartH + 28}" role="img" aria-label="Publications per year from 2005 to 2026 (255 total)">
    ${years.map((yr, i) => {
      const val = counts[yr];
      const h = Math.max(4, Math.round((val / maxVal) * chartH));
      const x = i * (barW + gap);
      const y = chartH - h;
      const isPeak = val >= 19;
      return `<g>
        <rect class="chart-bar" data-chart-year="${yr}" data-chart-count="${val}" tabindex="0" role="button" aria-label="${yr}: ${val} papers — click to filter" x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${isPeak ? 'var(--accent-cyan)' : 'var(--accent-indigo)'}" opacity="${isPeak ? '0.95' : '0.68'}"><title>${yr}: ${val} papers</title></rect>
        <text x="${x + barW / 2}" y="${y - 4}" text-anchor="middle" font-family="IBM Plex Mono" font-size="8.5" fill="var(--mute)">${val}</text>
        ${(yr % 5 === 0 || yr === 2005 || yr === 2026) ? `<text x="${x + barW / 2}" y="${chartH + 16}" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="var(--mute)">${yr}</text>` : ''}
      </g>`;
    }).join('')}
  </svg>`;
}

export function renderPublications(pubsJsonPath = '') {
  const topics = [...new Set(ALL_PUBS.flatMap(p => p.th || []))];
  const years = [...new Set(ALL_PUBS.map(p => p.y))].sort((a, b) => b - a);
  const maxCount = Math.max(...SITE.topicTotals.map(t => t.count));

  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'Publications', path: '/publications/' }],
    '255 peer-reviewed publications',
    'Complete verified publication list from OpenAlex & Dr. Singh’s CV (October 2026). Search across all 255 papers by title, journal or co-author, filter by research theme or time period, and copy BibTeX.')}
  <section class="sec-wrap"><div class="wrap">
    <div class="big">
      <div><strong>11,000</strong><span>citations (5,178 since 2021)</span></div>
      <div><strong>49</strong><span>h-index (35 since 2021)</span></div>
      <div><strong>281</strong><span>i10-index (161 since 2021)</span></div>
      <div><strong>255</strong><span>peer-reviewed papers</span></div>
    </div>

    <div class="grid2 sec" style="margin-top:36px">
      <div class="card">
        <div class="mono">Research output by theme (all 255 papers)</div>
        <div class="topic-dist" style="margin-top:16px">
          ${SITE.topicTotals.map(t => `<div class="dist-row">
            <span class="dist-name">${esc(t.name)}</span>
            <div class="dist-bar-bg"><div class="dist-bar" style="width:${Math.round((t.count / maxCount) * 100)}%;background:${t.color}"></div></div>
            <span class="dist-val">${t.count}</span>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="chart-head">
          <div class="mono">Publications per year (2005–2026)</div>
          <span class="chart-readout mono" id="chart-readout">Click a bar to filter</span>
        </div>
        <div style="margin-top:14px">${renderYearlyChart()}</div>
      </div>
    </div>

    <div class="sec">
      <h2>Most-cited landmark papers</h2>
      <div class="pub-list">
        ${CITED_PUBS.map(pubRow).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>Journal covers</h2>
      <p class="count" style="margin:0 0 16px">The group’s work has been featured on journal covers.</p>
      <div class="grid3 gal covers-grid">
        ${JOURNAL_COVERS.map(([id, cap]) => `<figure class="reveal" data-id="${id}" data-c="${esc(cap)}" tabindex="0" role="button" aria-label="View journal cover: ${esc(cap)}">
          <img width="300" height="400" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" src="${wix(id, 300, 400)}" alt="${esc(cap)}" data-initials="JC">
          <figcaption>${esc(cap)}</figcaption>
        </figure>`).join('')}
      </div>
    </div>

    <div class="sec" data-pubs-root data-pubs-url="${esc(pubsJsonPath)}">
      <h2>Complete publication list (${ALL_PUBS.length} papers)</h2>
      <div class="filters">
        <input id="pub-q" type="search" placeholder="Search title, journal, or co-author across all 255 papers…" aria-label="Search publications by title, journal, or co-author">
        <select id="pub-topic" aria-label="Filter by topic"><option value="">All topics (255)</option>${topics.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select>
        <select id="pub-year" aria-label="Filter by year"><option value="">All years</option><option value="3y">Last 3 years</option><option value="5y">Last 5 years</option><option value="10y">Last 10 years</option>${years.map(y => `<option value="${y}">${y}</option>`).join('')}</select>
        <select id="pub-sort" aria-label="Sort publications"><option value="newest">Newest first</option><option value="cited">Most cited</option></select>
      </div>
      <div class="count" id="pub-cnt">Showing 25 of ${ALL_PUBS.length} papers</div>
      <div id="pub-list" class="pub-list">
        ${ALL_PUBS.slice(0, 25).map(pubRow).join('')}
      </div>
      <p id="pub-empty" class="count" hidden>No papers match your current filter.</p>
      <div class="btns">
        <button type="button" class="btn p" id="pub-load-all">Load all ${ALL_PUBS.length} papers</button>
        ${extBtn(SITE.scholar, 'Google Scholar profile')}
        ${extBtn(SITE.orcid, 'ORCID')}
      </div>
      <p class="count" style="margin-top:16px">Compiled from OpenAlex, checked against Dr. Singh’s CV and updated in October 2026. Excludes conference abstracts, book chapters and patents (listed on the PI profile page).</p>
    </div>
  </div></section>`;
}

export function renderPeople() {
  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'People', path: '/people/' }],
    'The research group',
    '16 researchers currently work with Dr. Singh, including faculty members, postdoctoral fellows, PhD scholars and project scientists. 16 researchers have completed their PhDs in the group.')}
  <section class="sec-wrap"><div class="wrap">
    <div class="big">
      <div><strong>2</strong><span>Faculty &amp; postdocs</span></div>
      <div><strong>6</strong><span>PhD scholars (AcSIR)</span></div>
      <div><strong>8</strong><span>Project scientists &amp; associates</span></div>
      <div><strong>16</strong><span>PhD alumni worldwide</span></div>
    </div>

    <div class="group-banner reveal">
      <img width="1120" height="560" loading="eager" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous"
        src="${wix(PEOPLE.groupPhoto[0], 1400, 720)}"
        srcset="${wix(PEOPLE.groupPhoto[0], 720, 380)} 720w, ${wix(PEOPLE.groupPhoto[0], 1400, 720)} 1400w"
        sizes="(max-width: 900px) 100vw, 1120px"
        alt="${esc(PEOPLE.groupPhoto[1])}" data-initials="SPS">
    </div>

    <div class="sec">
      <h2>Principal Investigator</h2>
      <div class="card pi-card-mini">
        <div class="portrait-frame sq">
          <img src="${SITE.legacyAssetHost}images/pi/office-portrait-720.webp" width="160" height="160" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="Dr. Surya Prakash Singh" data-initials="SP">
        </div>
        <div>
          <h3>${SITE.piName}</h3>
          <div class="mono">Senior Principal Scientist (Scientist-F), CSIR–IICT</div>
          <p style="margin-top:10px">Solar-cell materials, photoredox catalysis and fluorescent dyes · <a href="mailto:${SITE.mail}">${SITE.mail}</a></p>
          <div class="btns" style="margin-top:14px"><a class="btn" href="/pi/">Profile, career and honours →</a></div>
        </div>
      </div>
    </div>

    <div class="sec"><h2>Faculty &amp; postdocs (2)</h2><p class="count" style="margin:0 0 18px">Early-career faculty members and postdoctoral fellows who lead their own projects within the group and are supported by national fellowships.</p><div class="team auto">${PEOPLE.faculty.map(personCard).join('')}</div></div>
    <div class="sec"><h2>PhD scholars (6)</h2><p class="count" style="margin:0 0 18px">Doctoral researchers registered with the Academy of Scientific and Innovative Research (AcSIR) at CSIR–IICT, supported by CSIR, UGC, DST-INSPIRE and project fellowships.</p><div class="team auto">${PEOPLE.phd.map(personCard).join('')}</div></div>
    <div class="sec"><h2>Project scientists &amp; associates (8)</h2><p class="count" style="margin:0 0 18px">Senior project associates and project associates working on sponsored research programmes in photovoltaics, photocatalysis and functional dyes.</p><div class="team auto">${PEOPLE.staff.map(personCard).join('')}</div></div>
    <div class="sec">
      <h2>PhD alumni (16)</h2>
      <p class="count" style="margin:0 0 14px">Graduates of the group now hold faculty positions, postdoctoral appointments abroad and research roles in the pharmaceutical industry.</p>
      <div class="tag-row" style="margin:0 0 22px">${PEOPLE.alumniBreakdown.map(b => `<span class="tag">${esc(b)}</span>`).join('')}</div>
      <div class="team auto">${PEOPLE.alumni.map(personCard).join('')}</div>
    </div>
  </div></section>`;
}

export function renderNews() {
  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'News', path: '/news/' }],
    'News & announcements',
    'Announcements, awards, events and national media coverage from the group.')}
  <section class="sec-wrap"><div class="wrap">
    <div class="sec" style="margin-top:0">
      <h2>Announcements</h2>
      <ul class="tl">
        ${NEWS.map(n => `<li class="reveal"><span class="y">${esc(n.date)}</span><div><span class="tag">${esc(n.kind)}</span><h3 class="news-h3"><a href="/news/${n.slug}/" style="text-decoration:none">${esc(n.title)} →</a></h3><p>${esc(n.summary)}</p></div></li>`).join('')}
      </ul>
    </div>
    <div class="sec">
      <h2>In the media</h2>
      <div class="tw">
        <table class="tbl"><thead><tr><th>Date</th><th>Outlet</th><th>Story</th></tr></thead><tbody>
          ${MEDIA.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td><td><a href="${m[4]}" target="_blank" rel="noopener noreferrer"><strong>${esc(m[2])} ↗</strong></a><br><span class="muted-p">${esc(m[3])}</span></td></tr>`).join('')}
        </tbody></table>
      </div>
    </div>
  </div></section>`;
}

export function renderNewsDetail(item) {
  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'News', path: '/news/' }, { name: item.date, path: `/news/${item.slug}/` }],
    item.title,
    `${item.kind} · ${item.date}`
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="card">
      ${item.body.map(p => `<p class="detail-p">${esc(p)}</p>`).join('')}
      ${item.links && item.links.length ? `<div class="btns">${item.links.map(l => l.internal ? `<a class="btn p" href="${l.url}">${esc(l.label)} →</a>` : extBtn(l.url, l.label, true)).join('')}</div>` : ''}
    </div>
    <div class="btns" style="margin-top:24px"><a class="btn" href="/news/">← All news &amp; media</a></div>
  </div></section>`;
}

export function renderGallery() {
  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery/' }],
    'Life in the lab',
    'Conferences, poster sessions, thesis defences, awards and group events. Select a photo to view it at full size.')}
  <section class="sec-wrap"><div class="wrap">
    ${GALLERY.map((g, gi) => `<div class="sec"${gi === 0 ? ' style="margin-top:0"' : ''}>
      <h2>${esc(g[0])}</h2>
      <div class="gal">
        ${g[1].map(([id, cap]) => `<figure class="reveal" data-id="${id}" data-c="${esc(cap)}" tabindex="0" role="button" aria-label="Open photo: ${esc(cap)}">
          <img width="600" height="450" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous"
            src="${wix(id, 600, 450)}"
            srcset="${wix(id, 400, 300)} 400w, ${wix(id, 800, 600)} 800w"
            sizes="(max-width: 640px) 100vw, 340px"
            alt="${esc(cap)}" data-initials="•">
          <figcaption>${esc(cap)}</figcaption>
        </figure>`).join('')}
      </div>
    </div>`).join('')}
  </div></section>`;
}

export function renderJoin() {
  return `${subHeader([{ name: 'Home', path: '/' }, { name: 'Openings & contact', path: '/join/' }],
    'Join & collaborate',
    'We welcome enquiries from prospective PhD students, postdoctoral researchers, and academic or industrial partners interested in collaboration.')}
  <section class="sec-wrap"><div class="wrap">
    <div class="sec" style="margin-top:0">
      <h2>Openings</h2>
      <div class="grid3">
        <div class="card"><div class="mono">AcSIR at CSIR–IICT</div><h3>PhD positions</h3><p>Students with a CSIR/UGC-JRF, DST-INSPIRE or equivalent fellowship can register for a PhD through AcSIR at CSIR–IICT. Write to Dr. Singh with your CV and research interests.</p></div>
        <div class="card"><div class="mono">National Fellowships</div><h3>Postdoctoral fellows</h3><p>We support applications for NPDF, DST-INSPIRE Faculty, CSIR-RA and similar fellowships in organic synthesis, organic electronics and photocatalysis.</p></div>
        <div class="card"><div class="mono">Funded Programmes</div><h3>Project positions</h3><p>Project Associate and Senior Project Associate positions become available on funded projects and are advertised on the <a href="${SITE.iictCareers}" target="_blank" rel="noopener noreferrer">CSIR–IICT careers page ↗</a>.</p></div>
      </div>
    </div>

    <div class="sec">
      <h2>Collaborate with the lab</h2>
      <div class="grid3">
        ${COLLABORATORS.areas.map(([num, title, desc]) => `<div class="card"><div class="mono">${num}</div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>`).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>Collaborating institutions</h2>
      <p class="count" style="margin:0 0 18px">Institutions with three or more jointly authored publications, plus licensing partners.</p>
      <div class="grid3">
        <div class="card">
          <div class="mono">National (${COLLABORATORS.national.length})</div>
          <ul class="clean-list">${COLLABORATORS.national.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <div class="mono">International (${COLLABORATORS.international.length})</div>
          <ul class="clean-list">${COLLABORATORS.international.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <div class="mono">Industry Partner</div>
          <ul class="clean-list">${COLLABORATORS.industry.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="mono" style="margin-top:24px">Getting here</div>
          <p class="detail-p">${esc(SITE.metroNote)}</p>
        </div>
      </div>
    </div>

    <div class="sec">
      <h2>Get in touch</h2>
      <div class="grid2">
        <div class="card">
          <div class="mono">Laboratory Address</div>
          <p style="margin-top:10px">${SITE.addr.map(esc).join('<br>')}<br><a href="mailto:${SITE.mail}">${SITE.mail}</a> · ${SITE.phone}</p>
          <p class="detail-p" style="margin-top:14px">${esc(SITE.metroNote)}</p>
        </div>
        <form class="form card" id="join-form" data-mail="${SITE.mail}">
          <label>Your name<input name="n" required autocomplete="name" placeholder="Dr. / Ms. / Mr. ..."></label>
          <label>Email<input type="email" name="e" required autocomplete="email" placeholder="you@institution.edu"></label>
          <label>Enquiry type<select name="p"><option>PhD student</option><option>Postdoctoral fellow</option><option>Project position</option><option>Collaboration</option></select></label>
          <label>Message<textarea name="m" required placeholder="Briefly share your background, research interests, or proposal..."></textarea></label>
          <button class="btn p" type="submit">Prepare email</button>
          <p class="note">Opens your email client with the message pre-filled. Attach your CV before sending.</p>
        </form>
      </div>
    </div>
  </div></section>`;
}
