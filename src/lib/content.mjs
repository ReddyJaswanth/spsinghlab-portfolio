import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const CONTENT_DIR = path.join(ROOT, 'content');
export const PUBLIC_DIR = path.join(ROOT, 'public');
export const ADMIN_DIR = path.join(ROOT, 'admin');

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    const rel = path.relative(ROOT, filePath);
    throw new Error(`Invalid JSON in "${rel}": ${err.message}. Check for missing quotes, commas, or brackets.`);
  }
}

function loadPublicationsByYear() {
  const pubsDir = path.join(CONTENT_DIR, 'publications');
  if (!fs.existsSync(pubsDir)) return [];

  const files = fs.readdirSync(pubsDir)
    .filter(f => f.endsWith('.json'))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

  const papers = [];
  for (const file of files) {
    const data = readJson(path.join(pubsDir, file));
    const list = Array.isArray(data) ? data : (data.papers || []);
    for (const p of list) {
      papers.push({
        id: p.id || '',
        year: Number(p.year ?? data.year),
        title: String(p.title || ''),
        authors: Array.isArray(p.authors) ? p.authors : [],
        venue: String(p.venue || ''),
        url: String(p.url || ''),
        citations: Number(p.citations || 0),
        openAccess: Boolean(p.openAccess),
        themes: Array.isArray(p.themes) ? p.themes : []
      });
    }
  }

  return papers.sort((a, b) => b.year - a.year || b.citations - a.citations);
}

/**
 * Compact wire format emitted to dist/assets/pubs.<hash>.json
 * to keep the lazy-loaded browser payload minimal.
 */
export function toCompactPub(p) {
  return {
    id: p.id,
    y: p.year,
    t: p.title,
    a: p.authors,
    v: p.venue,
    u: p.url,
    c: p.citations,
    oa: p.openAccess,
    th: p.themes
  };
}

export function loadContent() {
  const site = readJson(path.join(CONTENT_DIR, 'site.json'));
  const home = readJson(path.join(CONTENT_DIR, 'home.json'));
  const research = readJson(path.join(CONTENT_DIR, 'research.json'));
  const pi = readJson(path.join(CONTENT_DIR, 'pi.json'));
  const people = readJson(path.join(CONTENT_DIR, 'people.json'));
  const citedData = readJson(path.join(CONTENT_DIR, 'cited-publications.json'));
  const newsData = readJson(path.join(CONTENT_DIR, 'news.json'));
  const mediaData = readJson(path.join(CONTENT_DIR, 'media.json'));
  const gallery = readJson(path.join(CONTENT_DIR, 'gallery.json'));
  const join = readJson(path.join(CONTENT_DIR, 'join.json'));
  const moleculesData = readJson(path.join(CONTENT_DIR, 'molecules.json'));
  const publications = loadPublicationsByYear();

  return {
    site,
    home,
    research,
    pi,
    people,
    publications,
    citedPublications: (citedData.papers || []).map(p => ({
      ...p,
      year: Number(p.year),
      citations: Number(p.citations || 0),
      openAccess: Boolean(p.openAccess),
      authors: Array.isArray(p.authors) ? p.authors : [],
      themes: Array.isArray(p.themes) ? p.themes : []
    })),
    news: newsData.items || [],
    media: mediaData.items || [],
    gallery,
    join,
    moleculesData
  };
}
