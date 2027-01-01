import { esc } from '../../lib/html.mjs';
import { subHeader } from '../components.mjs';

export function renderJoin(content, stats) {
  const { site, join } = content;
  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'Openings & contact', path: '/join/' }],
    'Join & collaborate',
    join.lead,
    'join'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="sec" style="margin-top:0">
      <h2>Openings</h2>
      <div class="grid3">
        ${(join.openings || []).map(o => `<div class="card"><div class="mono">${esc(o.kicker)}</div><h3>${esc(o.title)}</h3><p>${esc(o.description)}${o.linkUrl ? ` <a href="${esc(o.linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(o.linkLabel || o.linkUrl)} ↗</a>` : ''}</p></div>`).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>Collaborate with the lab</h2>
      <div class="grid3">
        ${(join.collaborationAreas || []).map(c => `<div class="card"><div class="mono">${esc(c.number)}</div><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p></div>`).join('')}
      </div>
    </div>

    <div class="sec">
      <h2>Collaborating institutions</h2>
      <p class="count" style="margin:0 0 14px">Institutions with three or more jointly authored publications, plus licensing partners.</p>
      <div class="grid3">
        <div class="card">
          <div class="mono">National (${stats.nationalCount})</div>
          <ul class="clean-list">${(join.nationalInstitutions || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <div class="mono">International (${stats.internationalCount})</div>
          <ul class="clean-list">${(join.internationalInstitutions || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <div class="mono">Industry Partner</div>
          <ul class="clean-list">${(join.industryPartners || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="mono" style="margin-top:20px">Getting here</div>
          <p class="detail-p">${esc(site.contact.metroNote)}</p>
        </div>
      </div>
    </div>

    <div class="sec">
      <h2>Get in touch</h2>
      <div class="grid2">
        <div class="card">
          <div class="mono">Laboratory Address</div>
          <p style="margin-top:8px">${(site.contact.addressLines || []).map(esc).join('<br>')}<br><a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a> · ${esc(site.contact.phone)}</p>
          <p class="detail-p" style="margin-top:12px">${esc(site.contact.metroNote)}</p>
        </div>
        <form class="form card" id="join-form" data-mail="${esc(site.contact.email)}">
          <label>Your name<input name="n" required autocomplete="name" placeholder="Dr. / Ms. / Mr. ..."></label>
          <label>Email<input type="email" name="e" required autocomplete="email" placeholder="you@institution.edu"></label>
          <label>Enquiry type<select name="p">${(join.form?.enquiryTypes || ['PhD student', 'Postdoctoral fellow', 'Project position', 'Collaboration']).map(opt => `<option>${esc(opt)}</option>`).join('')}</select></label>
          <label>Message<textarea name="m" required placeholder="Briefly share your background, research interests, or proposal..."></textarea></label>
          <button class="btn p" type="submit">Prepare email</button>
          <p class="note">${esc(join.form?.note || '')}</p>
        </form>
      </div>
    </div>
  </div></section>`;
}
