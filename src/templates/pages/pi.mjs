import { esc, extBtn } from '../../lib/html.mjs';
import { resolveImage } from '../../lib/media.mjs';
import { subHeader, modernTimeline, compactAwardsList, simpleTimeline } from '../components.mjs';

export function renderPi(content, stats) {
  const { site, pi, media } = content;
  const officeDesk = pi.portraits?.officeDesk || { image: '', alt: site.piName };
  const awardsCabinet = pi.portraits?.awardsCabinet || { image: '', alt: site.piName };

  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Profile', path: '/profile/' }],
    pi.name,
    `${pi.title}, ${pi.department}`,
    'pi'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="pi2">
      <div>
        <div class="portrait-frame">
          <img src="${esc(resolveImage(officeDesk.image, { w: 480, h: 600 }))}" width="320" height="400" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="${esc(officeDesk.alt)}" data-initials="SP"${officeDesk.objectPosition ? ` style="object-position:${esc(officeDesk.objectPosition)}"` : ''}>
        </div>
        <div class="portrait-frame" style="margin-top:14px;aspect-ratio:4/3">
          <img src="${esc(resolveImage(awardsCabinet.image, { w: 480, h: 360 }))}" width="320" height="240" loading="lazy" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="${esc(awardsCabinet.alt)}" data-initials="SP">
        </div>
        <div class="card" style="margin-top:14px">
          <div class="mono">Contact</div>
          <p style="margin-top:8px">${(site.contact.addressLines || []).map(esc).join('<br>')}<br><a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a><br>${esc(site.contact.phone)}</p>
        </div>
      </div>
      <div>
        <div class="mono">Biography</div>
        ${(pi.biography || []).map((para, idx) => `<p class="${idx === 0 ? 'bio-lead' : 'muted-p'}">${esc(para)}</p>`).join('')}
        <div class="btns">
          ${extBtn(site.links.scholar, 'Google Scholar', true)}
          ${extBtn(site.links.orcid, 'ORCID')}
          ${extBtn(site.links.iict, 'CSIR-IICT')}
        </div>
        <div class="big big-5" style="margin-top:24px">
          <div><strong>${stats.totalPubs}</strong><span>publications</span></div>
          <div><strong>${esc(site.metrics.citations)}</strong><span>citations (${esc(site.metrics.citationsRecent)} since ${esc(site.metrics.citationsSinceYear)})</span></div>
          <div><strong>${esc(site.metrics.hIndex)}</strong><span>h-index (${esc(site.metrics.hIndexRecent)} since ${esc(site.metrics.citationsSinceYear)})</span></div>
          <div><strong>${esc(site.metrics.i10Index)}</strong><span>i10-index (${esc(site.metrics.i10IndexRecent)} since ${esc(site.metrics.citationsSinceYear)})</span></div>
          <div><strong>${stats.alumniCount}</strong><span>PhDs mentored</span></div>
        </div>
        <p class="count">Citation metrics from Google Scholar as of ${esc(site.metrics.asOf)}.</p>
      </div>
    </div>

    <div class="sec">
      <h2>Education</h2>
      ${modernTimeline((pi.education || []).map(e => ({
    date: e.year,
    title: e.title,
    subtitle: e.institution
  })), { variant: 'edu' })}
    </div>

    <div class="sec">
      <h2>Career</h2>
      ${modernTimeline((pi.career || []).map(c => ({
    date: c.period,
    title: c.role,
    subtitle: c.organization
  })), { variant: 'career' })}
    </div>

    <div class="sec">
      <h2>Honours &amp; awards</h2>
      ${compactAwardsList(pi.honours || [])}
    </div>

    <div class="sec">
      <h2>Professional memberships</h2>
      <div class="card">
        <ul class="membership-grid">${(pi.memberships || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </div>

    <div class="sec">
      <h2>Patent applications (${stats.patentsCount})</h2>
      <div class="tw"><table class="tbl"><thead><tr><th>Title</th><th>Inventors</th><th>Jurisdiction</th><th>Number</th></tr></thead><tbody>${(pi.patents || []).map(p => `<tr><td>${esc(p.title)}</td><td>${esc(p.inventors)}</td><td>${esc(p.jurisdiction)}</td><td><code>${esc(p.number)}</code></td></tr>`).join('')}</tbody></table></div>
    </div>

    <div class="sec">
      <h2>Books &amp; book chapters</h2>
      ${simpleTimeline((pi.books || []).map(b => ({ date: b.year, title: b.title, subtitle: b.details })))}
    </div>

    <div class="sec">
      <h2>Sponsored research &amp; technology transfer</h2>
      <p class="count" style="margin:0 0 14px">${stats.sponsoredProjectsTotal} sponsored projects ${esc(pi.projectsIntro)}</p>
      <div class="tw"><table class="tbl"><thead><tr><th>Project</th><th>Funder / partner</th><th>Role</th></tr></thead><tbody>${(pi.projects || []).map(p => `<tr><td>${esc(p.title)}</td><td>${esc(p.funder)}</td><td>${esc(p.role)}</td></tr>`).join('')}</tbody></table></div>
    </div>

    <div class="sec">
      <h2>In the media</h2>
      <div class="tw"><table class="tbl"><thead><tr><th>Date</th><th>Outlet</th><th>Story</th></tr></thead><tbody>${media.map(m => `<tr><td>${esc(m.date)}</td><td>${esc(m.outlet)}</td><td><a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(m.title)} ↗</strong></a><br><span class="muted-p">${esc(m.summary)}</span></td></tr>`).join('')}</tbody></table></div>
    </div>
  </div></section>`;
}
