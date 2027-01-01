import { esc } from '../../lib/html.mjs';
import { resolveImage, resolveImageSet } from '../../lib/media.mjs';
import { subHeader, personCard } from '../components.mjs';

export function renderPeople(content, stats) {
  const { site, pi, people } = content;
  const slides = (people.groupPhotos && people.groupPhotos.length)
    ? people.groupPhotos
    : [people.groupPhoto || { image: '', caption: '' }];
  const piPortrait = pi.portraits?.primary || { image: '', alt: site.piName };

  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'People', path: '/people/' }],
    'The research group',
    `${stats.currentMembers} researchers currently work with Dr. Singh, including postdoctoral fellows, PhD scholars and project associates. ${stats.alumniCount} researchers have completed their PhDs in the group.`,
    'people'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="big">
      <div><strong>${stats.facultyCount}</strong><span>PostDocs</span></div>
      <div><strong>${stats.phdCount}</strong><span>PhD scholars (AcSIR)</span></div>
      <div><strong>${stats.staffCount}</strong><span>Project Associates</span></div>
      <div><strong>${stats.alumniCount}</strong><span>PhD alumni worldwide</span></div>
    </div>

    <div class="group-carousel reveal" data-carousel aria-roledescription="carousel" aria-label="Research group photographs" tabindex="0">
      <div class="gc-viewport">
        <div class="gc-track" data-gc-track>
          ${slides.map((slide, i) => {
            const src = resolveImage(slide.image, { w: 1400, h: 788 });
            const srcset = resolveImageSet(slide.image, [[720, 405], [1400, 788]]);
            return `<figure class="gc-slide" aria-hidden="${i !== 0}">
              <img width="1280" height="720" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous"
                src="${esc(src)}"
                ${srcset ? `srcset="${esc(srcset)}" sizes="(max-width: 900px) 100vw, 1120px"` : ''}
                ${slide.objectPosition ? `style="object-position:${esc(slide.objectPosition)}"` : ''}
                alt="${esc(slide.caption)}" data-initials="SPS">
            </figure>`;
          }).join('')}
        </div>
        ${slides.length > 1 ? `
        <button type="button" class="gc-btn gc-prev" data-gc-prev aria-label="Previous group photo">‹</button>
        <button type="button" class="gc-btn gc-next" data-gc-next aria-label="Next group photo">›</button>
        ` : ''}
        <div class="gc-overlay">
          <div class="gc-cap" data-gc-cap>${esc(slides[0]?.caption || '')}</div>
          ${slides.length > 1 ? `
          <div class="gc-controls">
            <span class="gc-count mono" data-gc-count>1 / ${slides.length}</span>
            <div class="gc-dots" role="tablist" aria-label="Select group photo">
              ${slides.map((s, i) => `<button type="button" role="tab" class="gc-dot${i === 0 ? ' is-active' : ''}" aria-selected="${i === 0}" aria-label="Photo ${i + 1}: ${esc(s.caption)}" data-gc-dot="${i}"></button>`).join('')}
            </div>
          </div>` : ''}
        </div>
        ${slides.length > 1 ? '<div class="gc-progress" aria-hidden="true"><span data-gc-progress></span></div>' : ''}
      </div>
      <script type="application/json" data-gc-data>${JSON.stringify(slides.map(s => s.caption || '')).replace(/</g, '\\u003c')}</script>
    </div>

    <div class="sec">
      <h2>Principal Investigator</h2>
      <div class="card pi-card-mini">
        <div class="portrait-frame sq">
          <img src="${esc(resolveImage(piPortrait.image, { w: 320, h: 320 }))}" width="160" height="160" fetchpriority="high" decoding="async" referrerpolicy="no-referrer" crossorigin="anonymous" alt="${esc(site.piName)}" data-initials="SP">
        </div>
        <div>
          <h3>${esc(site.piName)}</h3>
          <div class="mono">${esc(pi.title)}, CSIR–IICT</div>
          <p style="margin-top:8px">${esc(pi.summaryShort)} · <a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></p>
          <div class="btns" style="margin-top:12px"><a class="btn" href="/profile/">Profile, career and honours →</a></div>
        </div>
      </div>
    </div>

    <div class="sec"><h2>PostDocs (${stats.facultyCount})</h2><p class="count" style="margin:0 0 14px">${esc(people.descriptions.faculty)}</p><div class="team auto">${people.faculty.map(personCard).join('')}</div></div>
    <div class="sec"><h2>PhD scholars (${stats.phdCount})</h2><p class="count" style="margin:0 0 14px">${esc(people.descriptions.phd)}</p><div class="team auto">${people.phd.map(personCard).join('')}</div></div>
    <div class="sec"><h2>Project Associates (${stats.staffCount})</h2><p class="count" style="margin:0 0 14px">${esc(people.descriptions.staff)}</p><div class="team auto">${people.staff.map(personCard).join('')}</div></div>
    <div class="sec">
      <h2>PhD alumni (${stats.alumniCount})</h2>
      <p class="count" style="margin:0 0 12px">${esc(people.descriptions.alumni)}</p>
      <div class="tag-row" style="margin:0 0 18px">${(people.alumniBreakdown || []).map(b => `<span class="tag">${esc(b)}</span>`).join('')}</div>
      <div class="team auto">${people.alumni.map(personCard).join('')}</div>
    </div>
  </div></section>`;
}
