import { esc, extBtn } from '../../lib/html.mjs';
import { resolveImage } from '../../lib/media.mjs';
import { subHeader, pubRow } from '../components.mjs';

function renderYearlyChart(publications, minYear, maxYear) {
  const counts = {};
  for (const p of publications) counts[p.year] = (counts[p.year] || 0) + 1;
  const years = Object.keys(counts).map(Number).sort((a, b) => a - b);
  const maxVal = Math.max(...Object.values(counts), 1);
  const barW = 20;
  const gap = 8;
  const chartW = years.length * (barW + gap);
  const chartH = 120;

  return `<svg class="pub-chart-svg" viewBox="0 0 ${chartW} ${chartH + 28}" role="img" aria-label="Publications per year from ${minYear} to ${maxYear} (${publications.length} total)">
    ${years.map((yr, i) => {
      const val = counts[yr];
      const h = Math.max(4, Math.round((val / maxVal) * chartH));
      const x = i * (barW + gap);
      const y = chartH - h;
      const isPeak = val >= 19;
      return `<g>
        <rect class="chart-bar" data-chart-year="${yr}" data-chart-count="${val}" tabindex="0" role="button" aria-label="${yr}: ${val} papers — click to filter" x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${isPeak ? 'var(--accent-cyan)' : 'var(--accent-indigo)'}" opacity="${isPeak ? '0.95' : '0.68'}"><title>${yr}: ${val} papers</title></rect>
        <text x="${x + barW / 2}" y="${y - 4}" text-anchor="middle" font-family="IBM Plex Mono" font-size="8.5" fill="var(--mute)">${val}</text>
        ${(yr % 5 === 0 || yr === minYear || yr === maxYear) ? `<text x="${x + barW / 2}" y="${chartH + 16}" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="var(--mute)">${yr}</text>` : ''}
      </g>`;
    }).join('')}
  </svg>`;
}

export function renderPublications(content, stats, pubsJsonPath = '') {
  const { site, publications, citedPublications, gallery } = content;
  const topics = [...new Set(publications.flatMap(p => p.themes || []))];
  const years = [...new Set(publications.map(p => p.year))].sort((a, b) => b - a);
  const maxCount = Math.max(...stats.topicTotals.map(t => t.count), 1);

  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Publications', path: '/publications/' }],
    `${stats.totalPubs} peer-reviewed publications`,
    `Complete verified publication list from OpenAlex & Dr. Singh’s CV (${site.metrics.asOf}). Search across all ${stats.totalPubs} papers by title, journal or co-author, filter by research theme or time period, and copy BibTeX.`,
    'publications'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="big">
      <div><strong>${esc(site.metrics.citations)}</strong><span>citations (${esc(site.metrics.citationsRecent)} since ${esc(site.metrics.citationsSinceYear)})</span></div>
      <div><strong>${esc(site.metrics.hIndex)}</strong><span>h-index (${esc(site.metrics.hIndexRecent)} since ${esc(site.metrics.citationsSinceYear)})</span></div>
      <div><strong>${esc(site.metrics.i10Index)}</strong><span>i10-index (${esc(site.metrics.i10IndexRecent)} since ${esc(site.metrics.citationsSinceYear)})</span></div>
      <div><strong>${stats.totalPubs}</strong><span>peer-reviewed papers</span></div>
    </div>

    <div class="grid2 sec" style="margin-top:30px">
      <div class="card">
        <div class="mono">Research output by theme (all ${stats.totalPubs} papers)</div>
        <div class="topic-dist" style="margin-top:14px">
          ${stats.topicTotals.map(t => `<div class="dist-row">
            <span class="dist-name">${esc(t.name)}</span>
            <div class="dist-bar-bg"><div class="dist-bar" style="width:${Math.round((t.count / maxCount) * 100)}%;background:${t.color}"></div></div>
            <span class="dist-val">${t.count}</span>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="chart-head">
          <div class="mono">Publications per year (${stats.minYear}–${stats.maxYear})</div>
          <span class="chart-readout mono" id="chart-readout">Click a bar to filter</span>
        </div>
        <div style="margin-top:12px">${renderYearlyChart(publications, stats.minYear, stats.maxYear)}</div>
      </div>
    </div>

    <div class="sec">
      <h2>Most-cited landmark papers</h2>
      <div class="pub-list">
        ${citedPublications.map(pubRow).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>Journal covers</h2>
      <p class="count" style="margin:0 0 14px">The group’s work has been featured on journal covers.</p>
      <div class="grid3 gal covers-grid">
        ${(gallery.journalCovers || []).map(cover => `<figure class="reveal" data-id="${esc(cover.image)}" data-c="${esc(cover.caption)}" tabindex="0" role="button" aria-label="View journal cover: ${esc(cover.caption)}">
          <img width="300" height="400" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" src="${esc(resolveImage(cover.image, { w: 300, h: 400 }))}" alt="${esc(cover.caption)}" data-initials="JC">
          <figcaption>${esc(cover.caption)}</figcaption>
        </figure>`).join('')}
      </div>
    </div>

    <div class="sec" data-pubs-root data-pubs-url="${esc(pubsJsonPath)}" data-cutoff-3y="${stats.filterCutoffs['3y']}" data-cutoff-5y="${stats.filterCutoffs['5y']}" data-cutoff-10y="${stats.filterCutoffs['10y']}">
      <h2>Complete publication list (${stats.totalPubs} papers)</h2>
      <div class="filters">
        <input id="pub-q" type="search" placeholder="Search title, journal, or co-author across all ${stats.totalPubs} papers…" aria-label="Search publications by title, journal, or co-author">
        <select id="pub-topic" aria-label="Filter by topic"><option value="">All topics (${stats.totalPubs})</option>${topics.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select>
        <select id="pub-year" aria-label="Filter by year"><option value="">All years</option><option value="3y">Last 3 years</option><option value="5y">Last 5 years</option><option value="10y">Last 10 years</option>${years.map(y => `<option value="${y}">${y}</option>`).join('')}</select>
        <select id="pub-sort" aria-label="Sort publications"><option value="newest">Newest first</option><option value="cited">Most cited</option></select>
      </div>
      <div class="count" id="pub-cnt">Showing ${Math.min(25, stats.totalPubs)} of ${stats.totalPubs} papers</div>
      <div id="pub-list" class="pub-list">
        ${publications.slice(0, 25).map(pubRow).join('')}
      </div>
      <p id="pub-empty" class="count" hidden>No papers match your current filter.</p>
      <div class="btns">
        <button type="button" class="btn p" id="pub-load-all">Load all ${stats.totalPubs} papers</button>
        ${extBtn(site.links.scholar, 'Google Scholar profile')}
        ${extBtn(site.links.orcid, 'ORCID')}
      </div>
      <p class="count" style="margin-top:14px">Compiled from OpenAlex, checked against Dr. Singh’s CV and updated in ${esc(site.metrics.asOf)}. Excludes conference abstracts, book chapters and patents (listed on the Profile page).</p>
    </div>
  </div></section>`;
}
