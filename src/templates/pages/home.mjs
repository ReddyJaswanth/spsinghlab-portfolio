import { esc, extBtn } from '../../lib/html.mjs';
import { resolveImage } from '../../lib/media.mjs';
import {
  renderHomeHeroBg,
  renderHomeResearchBg,
  renderHomeSpectrumBg,
  renderHomeNodesBg,
  renderHomeCtaBg
} from '../backgrounds.mjs';
import {
  personCard,
  pubRow,
  themeMotifSvg,
  renderMol3DWidget
} from '../components.mjs';

export function renderHome(content, stats) {
  const { site, home, research, pi, people, publications, news, media, gallery, moleculesData } = content;
  const s = home.sections;
  const hero = home.hero;
  const steps = home.pathway.steps || [];
  const firstStep = steps[0] || {};

  const homeStats = [
    { value: String(stats.totalPubs), label: 'Peer-reviewed publications' },
    { value: site.metrics.citations, label: `Total citations (${site.metrics.citationsRecent} since ${site.metrics.citationsSinceYear})` },
    { value: site.metrics.hIndex, label: `h-index (${site.metrics.hIndexRecent} since ${site.metrics.citationsSinceYear})` },
    { value: String(stats.patentsCount), label: 'Patents (India, Japan & USA)' }
  ];

  const piPortrait = pi.portraits?.primary || { image: '', alt: site.piName };
  const previewPhotos = (gallery.albums || []).flatMap(a => a.photos || []).slice(0, s.galleryPreviewCount || 6);

  return `<section class="hero has-bg">
    ${renderHomeHeroBg()}
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <div class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span>${esc(hero.eyebrow)}</div>
        <h1>${esc(hero.title)}</h1>
        <p class="hero-lead">${esc(hero.lead)}</p>
        <div class="btns">
          <a class="btn p" href="${esc(hero.primaryCta.href)}">${esc(hero.primaryCta.label)}</a>
          <a class="btn" href="/publications/">${stats.totalPubs} ${esc(hero.publicationsCtaLabel)}</a>
          <a class="btn ghost" href="${esc(hero.joinCta.href)}">${esc(hero.joinCta.label)}</a>
        </div>
        <div class="hero-highlights">
          ${(hero.highlights || []).map(h => {
            const val = h.autoKey && stats[h.autoKey] != null ? stats[h.autoKey] : h.value;
            return `<a href="${esc(h.href)}"><strong>${esc(val)}</strong> ${esc(h.label)}</a>`;
          }).join('')}
        </div>
      </div>
      <div class="hero-visual">
        ${renderMol3DWidget(moleculesData, hero.defaultMolecule, { showSwitcher: true })}
      </div>
    </div>
  </section>

  <section class="stats" aria-label="Laboratory impact metrics">
    <div class="wrap stats-grid">
      ${homeStats.map(st => `<div class="stat-cell"><strong>${esc(st.value)}</strong><span>${esc(st.label)}</span></div>`).join('')}
    </div>
  </section>

  <section class="journal-strip" aria-label="Selected journals where the group publishes">
    <div class="wrap journal-inner">
      <span class="mono journal-label">Published in</span>
      <div class="journal-marquee">
        <div class="journal-track">
          <div class="journal-group">${(site.journals || []).map(j => `<span class="journal-chip">${esc(j)}</span>`).join('')}</div>
          <div class="journal-group" aria-hidden="true">${(site.journals || []).map(j => `<span class="journal-chip">${esc(j)}</span>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block has-bg">
    ${renderHomeResearchBg()}
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">${esc(s.researchKicker)}</div>
          <h2>${esc(s.researchTitle)}</h2>
        </div>
        <a class="more" href="/research/">${esc(s.researchMore)}</a>
      </div>

      <div class="pathway-card reveal">
        <div class="pathway-head">
          <span class="mono">${esc(home.pathway.kicker)}</span>
          <h3>${esc(home.pathway.title)}</h3>
        </div>
        <p class="muted-p">${esc(research.overviewParagraphs[0])} ${esc(research.overviewParagraphs[1])}</p>
        <div class="pathway-steps" role="tablist" aria-label="Molecular photophysics workflow">
          ${steps.map((step, i) => `${i > 0 ? `<div class="p-arrow" aria-hidden="true"><svg viewBox="0 0 40 16" fill="none"><path d="M2 8 H36 M30 2 L36 8 L30 14" stroke="${i === 1 ? 'var(--accent-cyan)' : 'var(--accent-solar)'}" stroke-width="2" stroke-linecap="round"/></svg></div>` : ''}
          <button type="button" role="tab" aria-selected="${i === 0}" class="p-step${i === 0 ? ' is-active' : ''}" data-pathway-step="${i}">
            <span class="p-num">${esc(step.number)}</span>
            <strong>${esc(step.title)}</strong>
            <p>${esc(step.summary)}</p>
          </button>`).join('')}
        </div>
        <div class="pathway-detail" data-pathway-panel aria-live="polite">
          <span class="mono" data-pathway-kicker>${esc(firstStep.detailKicker)}</span>
          <p data-pathway-text>${esc(firstStep.detailText)}</p>
          <a class="more" data-pathway-link href="${esc(firstStep.linkHref)}">${esc(firstStep.linkLabel)}</a>
        </div>
        <script type="application/json" id="pathway-data">${JSON.stringify(steps).replace(/</g, '\\u003c')}</script>
      </div>

      <div class="research-sub">
        <div class="research-sub-head">
          <div class="mono">${esc(s.areasKicker)}</div>
          <h3>${esc(s.areasTitle)}</h3>
        </div>
        <div class="areas">
          ${research.themes.map(r => `<a class="area reveal" href="/research/${esc(r.slug)}/">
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
    ${renderHomeSpectrumBg()}
    <div class="wrap pi">
      <div class="portrait-frame reveal">
        <img src="${esc(resolveImage(piPortrait.image, { w: 480, h: 600 }))}" width="340" height="425" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="${esc(piPortrait.alt)}" data-initials="SP">
      </div>
      <div class="pi-copy reveal">
        <div class="mono">${esc(s.piKicker)}</div>
        <h2>${esc(site.piName)}</h2>
        <div class="mono pi-role">${esc(pi.roleLine)}</div>
        <p>${esc(s.piBioShort)}</p>
        <ul class="pill-list">
          ${(s.piHighlights || []).map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
        <div class="btns">
          <a class="btn p" href="/profile/">Full profile</a>
          ${extBtn(site.links.scholar, 'Google Scholar')}
          ${extBtn(site.links.orcid, 'ORCID')}
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block">
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">${esc(s.pubsKicker)}</div>
          <h2>${esc(s.pubsTitle)}</h2>
        </div>
        <a class="more" href="/publications/">All ${stats.totalPubs} publications →</a>
      </div>
      <div class="pub-list">
        ${publications.slice(0, s.recentPubsCount || 5).map(pubRow).join('')}
      </div>
    </div>
  </section>

  <section class="sec-block alt-band">
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">${esc(s.peopleKicker)}</div>
          <h2>${esc(s.peopleTitle)}</h2>
        </div>
        <a class="more" href="/people/">All ${stats.currentMembers} members &amp; ${stats.alumniCount} alumni →</a>
      </div>
      <div class="team">
        ${people.faculty.concat(people.phd).map(personCard).join('')}
      </div>
    </div>
  </section>

  <section class="sec-block has-bg">
    ${renderHomeNodesBg()}
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">${esc(s.newsKicker)}</div>
          <h2>${esc(s.newsTitle)}</h2>
        </div>
        <a class="more" href="/news/">All news &amp; ${stats.mediaCount} press articles →</a>
      </div>
      <div class="inst">
        ${news.slice(0, s.recentNewsCount || 3).map(n => `<article class="card news-card reveal">
          <div>
            <div class="mono">${esc(n.date)} · ${esc(n.kind)}</div>
            <h3><a class="news-title-link" href="/news/${esc(n.slug)}/">${esc(n.title)}</a></h3>
            <p>${esc(n.summary)}</p>
          </div>
          <div class="news-links">
            ${(n.links || []).map(l => l.internal
              ? `<a class="pub-btn" href="${esc(l.url)}">${esc(l.label)} →</a>`
              : `<a class="pub-btn" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
            ).join('')}
            <a class="pub-btn" href="/news/${esc(n.slug)}/">Details →</a>
          </div>
        </article>`).join('')}
      </div>
      <div class="media-bar">
        <span class="mono">Press articles</span>
        <div class="media-bar-links">
          ${media.slice(0, 5).map(m => `<a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.outlet)}: ${esc(m.title)} ↗</a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="sec-block alt-band">
    <div class="wrap">
      <div class="head">
        <div>
          <div class="mono">${esc(s.galleryKicker)}</div>
          <h2>${esc(s.galleryTitle)}</h2>
        </div>
        <a class="more" href="/gallery/">View full gallery →</a>
      </div>
      <div class="strip gal">
        ${previewPhotos.map(p => `<figure class="reveal" data-id="${esc(p.image)}" data-c="${esc(p.caption)}" tabindex="0" role="button" aria-label="View photo: ${esc(p.caption)}">
          <img width="400" height="300" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" src="${esc(resolveImage(p.image, { w: 400, h: 300 }))}" alt="${esc(p.caption)}" data-initials="•">
        </figure>`).join('')}
      </div>
    </div>
  </section>

  <section class="cta-band has-bg">
    ${renderHomeCtaBg()}
    <div class="wrap join-grid">
      <div>
        <div class="mono">${esc(home.cta.kicker)}</div>
        <h2>${esc(home.cta.title)}</h2>
        <p class="cta-lead">${esc(home.cta.lead)}</p>
        <div class="btns">
          <a class="btn p" href="mailto:${esc(site.contact.email)}">${esc(home.cta.primaryLabel)}</a>
          <a class="btn" href="/join/">${esc(home.cta.secondaryLabel)}</a>
        </div>
      </div>
      <ul class="roles">
        ${(home.cta.roles || []).map(r => `<li><b>${esc(r.role)}</b><span>${esc(r.status)}</span></li>`).join('')}
      </ul>
    </div>
  </section>`;
}
