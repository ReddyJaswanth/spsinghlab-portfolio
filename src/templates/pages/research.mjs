import { esc, normalizeDoi } from '../../lib/html.mjs';
import { subHeader, pubRow, renderMol3DWidget } from '../components.mjs';

export function renderResearchOverview(content, stats) {
  const { site, research } = content;
  const countByTopic = new Map(stats.topicTotals.map(t => [t.name, t.count]));
  const summaryStats = [
    { value: countByTopic.get('Solar & energy') || 0, label: 'solar & energy papers' },
    { value: countByTopic.get('Catalysis & synthesis') || 0, label: 'catalysis & synthesis' },
    { value: countByTopic.get('Dyes & sensing') || 0, label: 'dyes & sensing' },
    { value: countByTopic.get('Nanohoops & macrocycles') || 0, label: 'nanohoops & macrocycles' }
  ];

  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research/' }],
    research.heading,
    `${site.tagline} ${research.leadSuffix}`,
    'research'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="card">
      <div class="mono">Overview</div>
      ${(research.overviewParagraphs || []).map(p => `<p class="detail-p">${esc(p)}</p>`).join('')}
    </div>
    <div class="big" style="margin-top:24px">
      ${summaryStats.map(s => `<div><strong>${s.value}</strong><span>${esc(s.label)}</span></div>`).join('')}
    </div>
    <div class="sec">
      ${research.themes.map(r => `<article class="prog reveal">
        <div class="prog-side">
          <div class="mono">Area ${esc(r.num)} · ${esc(r.category)}</div>
          <h3>${esc(r.title)}</h3>
          <div class="prog-badge">${esc(r.metric)} · ${esc(r.wavelength)}</div>
          <div class="btns"><a class="btn" href="/research/${esc(r.slug)}/">Explore theme →</a></div>
        </div>
        <div class="prog-main">
          <p>${esc(r.summary)}</p>
          <h4>Significance</h4>
          <p>${esc(r.significance)}</p>
          <h4>Key result</h4>
          <p>${esc(r.keyResult)}</p>
          <div class="tag-row">${(r.tags || []).slice(0, 6).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
      </article>`).join('')}
    </div>
    <div class="sec">
      <h2>Technology transfer</h2>
      <div class="card">
        <div class="mono">${esc(research.licensing.kicker)}</div>
        <h3>${esc(research.licensing.title)}</h3>
        <p>${esc(research.licensing.description)}</p>
      </div>
    </div>
  </div></section>`;
}

export function renderResearchDetail(theme, content, stats) {
  const { research, publications, moleculesData } = content;
  const others = research.themes.filter(x => x.slug !== theme.slug);
  const byDoi = new Map(publications.map(p => [normalizeDoi(p.url), p]));
  const selectedPapers = (theme.paperDois || []).map(d => byDoi.get(normalizeDoi(d))).filter(Boolean);

  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research/' }, { name: theme.title, path: `/research/${theme.slug}/` }],
    theme.title,
    theme.summary,
    theme.slug
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="grid2 theme-hero-split">
      <div>
        <div class="card">
          <div class="mono">Overview</div>
          ${(theme.overview || []).map(p => `<p class="detail-p">${esc(p)}</p>`).join('')}
          <div class="mono" style="margin-top:20px">Significance</div>
          <p class="detail-p">${esc(theme.significance)}</p>
        </div>
        <div class="card" style="margin-top:18px">
          <div class="mono">Scientific Approach</div>
          <ul class="clean-list">${(theme.approach || []).map(item => `<li>${esc(item)}</li>`).join('')}</ul>
          <div class="mono" style="margin-top:20px">Current Work</div>
          <p class="detail-p">${esc(theme.currentWork)}</p>
        </div>
      </div>
      <div>
        ${renderMol3DWidget(moleculesData, theme.molId, { showSwitcher: false, compact: true })}
        <div class="card" style="margin-top:18px">
          <div class="mono">Materials &amp; Techniques</div>
          <div class="tag-row" style="margin-top:10px">${(theme.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <div class="mono" style="margin-top:20px">Collaborators &amp; Co-authors</div>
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
        <a class="more" href="/publications/">View all ${stats.totalPubs} papers →</a>
      </div>
      <div class="pub-list">
        ${selectedPapers.map(pubRow).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>All research areas</h2>
      <div class="grid3">
        ${others.map(x => `<a class="card card-link" href="/research/${esc(x.slug)}/"><div class="mono">Area ${esc(x.num)} · ${esc(x.category)}</div><h3>${esc(x.title)}</h3><p>${esc(x.metric)}</p></a>`).join('')}
      </div>
    </div>
  </div></section>`;
}
