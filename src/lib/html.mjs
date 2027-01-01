export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function initials(name) {
  return String(name || '')
    .replace(/^Dr\.\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || '•';
}

export function extBtn(url, label, primary = false) {
  return `<a class="btn${primary ? ' p' : ''}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
}

export function makeBibtex(p) {
  const first = (p.title || '').split(/\s+/)[0].replace(/[^a-zA-Z]/g, '') || 'Paper';
  const authors = p.authors && p.authors.length ? p.authors.join(' and ') : 'Singh, Surya Prakash';
  const doi = (p.url || '').replace(/^https?:\/\/doi\.org\//i, '');
  return `@article{Singh${p.year}_${first},\n  author = {${authors}},\n  title = {${p.title}},\n  journal = {${p.venue}},\n  year = {${p.year}},\n  doi = {${doi}}\n}`;
}

export function formatAuthors(arr) {
  if (!arr || !arr.length) return '';
  const list = arr.length > 7
    ? [...arr.slice(0, 5), '…', arr[arr.length - 1]]
    : arr;
  return list
    .map(name => name.includes('Surya Prakash Singh') ? `<strong>${esc(name)}</strong>` : esc(name))
    .join(', ');
}

export function normalizeDoi(urlOrDoi) {
  return String(urlOrDoi || '')
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
    .trim()
    .toLowerCase();
}
