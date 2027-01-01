import { esc, extBtn } from '../../lib/html.mjs';
import { subHeader } from '../components.mjs';

export function renderNews(content) {
  const { news, media } = content;
  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'News', path: '/news/' }],
    'News & announcements',
    'Announcements, awards, events and national media coverage from the group.',
    'news'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="sec" style="margin-top:0">
      <h2>Announcements</h2>
      <ul class="tl">
        ${news.map(n => `<li class="reveal"><span class="y">${esc(n.date)}</span><div><span class="tag">${esc(n.kind)}</span><h3 class="news-h3"><a href="/news/${esc(n.slug)}/" style="text-decoration:none">${esc(n.title)} →</a></h3><p>${esc(n.summary)}</p></div></li>`).join('')}
      </ul>
    </div>
    <div class="sec">
      <h2>In the media</h2>
      <div class="tw">
        <table class="tbl"><thead><tr><th>Date</th><th>Outlet</th><th>Story</th></tr></thead><tbody>
          ${media.map(m => `<tr><td>${esc(m.date)}</td><td>${esc(m.outlet)}</td><td><a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(m.title)} ↗</strong></a><br><span class="muted-p">${esc(m.summary)}</span></td></tr>`).join('')}
        </tbody></table>
      </div>
    </div>
  </div></section>`;
}

export function renderNewsDetail(item) {
  return `${subHeader(
    [{ name: 'Home', path: '/' }, { name: 'News', path: '/news/' }, { name: item.date, path: `/news/${item.slug}/` }],
    item.title,
    `${item.kind} · ${item.date}`,
    'news'
  )}
  <section class="sec-wrap"><div class="wrap">
    <div class="card">
      ${(item.body || []).map(p => `<p class="detail-p">${esc(p)}</p>`).join('')}
      ${item.links && item.links.length ? `<div class="btns">${item.links.map(l => l.internal ? `<a class="btn p" href="${esc(l.url)}">${esc(l.label)} →</a>` : extBtn(l.url, l.label, true)).join('')}</div>` : ''}
    </div>
    <div class="btns" style="margin-top:20px"><a class="btn" href="/news/">← All news &amp; media</a></div>
  </div></section>`;
}
