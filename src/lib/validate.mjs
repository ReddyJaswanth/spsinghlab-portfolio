import fs from 'node:fs';
import path from 'node:path';
import { loadContent, PUBLIC_DIR } from './content.mjs';
import { isLocalPath, isExternalUrl, isWixId } from './media.mjs';

function isValidUrlOrInternal(val) {
  if (!val || typeof val !== 'string') return false;
  return val.startsWith('/') || /^https?:\/\//i.test(val) || /^mailto:/i.test(val);
}

/**
 * Validates all content/*.json files and prints plain-English guidance
 * whenever a required field, slug, URL, molecule ID, or local image is invalid.
 */
export function validateContent(content = loadContent()) {
  const errors = [];
  const warnings = [];
  const check = (cond, msg) => { if (!cond) errors.push(msg); };
  const warn = (cond, msg) => { if (!cond) warnings.push(msg); };

  const checkImage = (value, label) => {
    if (!value || typeof value !== 'string') {
      errors.push(`${label}: image path or URL is missing.`);
      return;
    }
    if (isWixId(value) || isExternalUrl(value)) return;
    if (isLocalPath(value)) {
      const diskPath = path.join(PUBLIC_DIR, value.slice(1));
      if (!fs.existsSync(diskPath)) {
        errors.push(`${label}: local image "${value}" was not found at "public${value}".`);
      }
      return;
    }
    warnings.push(`${label}: image value "${value}" should start with "/images/", "https://", or be a Wix media ID.`);
  };

  // Site info
  check(Boolean(content.site?.name), 'content/site.json: "name" is required.');
  check(Boolean(content.site?.url && /^https?:\/\//i.test(content.site.url)), 'content/site.json: "url" must start with https:// or http://.');
  check(Boolean(content.site?.contact?.email?.includes('@')), 'content/site.json: "contact.email" must be a valid email address.');
  check(Array.isArray(content.site?.nav) && content.site.nav.length > 0, 'content/site.json: "nav" must have at least one link.');

  // Research themes & molecule references
  const molIds = new Set(Object.keys(content.moleculesData?.molecules || {}));
  check(molIds.size > 0, 'content/molecules.json: at least one molecule is required.');
  const themeSlugs = new Set();
  for (const [i, t] of (content.research?.themes || []).entries()) {
    const label = `content/research.json theme #${i + 1} (${t.slug || 'unnamed'})`;
    check(Boolean(t.slug && /^[a-z0-9-]+$/.test(t.slug)), `${label}: "slug" must contain only lowercase letters, numbers, and hyphens.`);
    check(!themeSlugs.has(t.slug), `${label}: duplicate slug "${t.slug}".`);
    themeSlugs.add(t.slug);
    check(Boolean(t.title), `${label}: "title" is required.`);
    check(molIds.has(t.molId), `${label}: "molId" ("${t.molId}") does not exist in content/molecules.json.`);
  }

  // News items
  const newsSlugs = new Set();
  for (const [i, n] of (content.news || []).entries()) {
    const label = `content/news.json item #${i + 1} (${n.slug || 'unnamed'})`;
    check(Boolean(n.slug && /^[a-z0-9-]+$/.test(n.slug)), `${label}: "slug" must contain only lowercase letters, numbers, and hyphens.`);
    check(!newsSlugs.has(n.slug), `${label}: duplicate slug "${n.slug}".`);
    newsSlugs.add(n.slug);
    check(Boolean(n.title && n.date && n.summary), `${label}: "title", "date", and "summary" are required.`);
    for (const l of n.links || []) {
      check(isValidUrlOrInternal(l.url), `${label}: link URL "${l.url}" must start with "/" or "https://".`);
    }
  }

  // PI portraits
  for (const [key, portrait] of Object.entries(content.pi?.portraits || {})) {
    checkImage(portrait?.image, `content/pi.json portraits.${key}`);
  }

  // People photos
  checkImage(content.people?.groupPhoto?.image, 'content/people.json groupPhoto');
  for (const [i, slide] of (content.people?.groupPhotos || []).entries()) {
    checkImage(slide?.image, `content/people.json groupPhotos #${i + 1}`);
  }
  for (const group of ['faculty', 'phd', 'staff', 'alumni']) {
    for (const [i, person] of (content.people?.[group] || []).entries()) {
      const label = `content/people.json ${group} #${i + 1} (${person?.name || 'unnamed'})`;
      check(Boolean(person?.name), `${label}: "name" is required.`);
      check(Boolean(person?.role), `${label}: "role" is required.`);
      checkImage(person?.photo, label);
    }
  }

  // Gallery & covers
  for (const [i, cover] of (content.gallery?.journalCovers || []).entries()) {
    checkImage(cover?.image, `content/gallery.json journalCovers #${i + 1}`);
    warn(Boolean(cover?.caption), `content/gallery.json journalCovers #${i + 1}: caption is recommended for accessibility.`);
  }
  for (const [ai, album] of (content.gallery?.albums || []).entries()) {
    check(Boolean(album?.title), `content/gallery.json album #${ai + 1}: "title" is required.`);
    for (const [pi, photo] of (album?.photos || []).entries()) {
      checkImage(photo?.image, `content/gallery.json album "${album?.title}" photo #${pi + 1}`);
      warn(Boolean(photo?.caption), `content/gallery.json album "${album?.title}" photo #${pi + 1}: caption is recommended.`);
    }
  }

  // Media coverage
  for (const [i, m] of (content.media || []).entries()) {
    check(Boolean(m?.title && m?.outlet), `content/media.json item #${i + 1}: "title" and "outlet" are required.`);
    check(isValidUrlOrInternal(m?.url), `content/media.json item #${i + 1}: "url" ("${m?.url}") must start with https://.`);
  }

  // Publications
  const seenIds = new Set();
  for (const [i, p] of (content.publications || []).entries()) {
    const label = `publications #${i + 1} (${p?.title?.slice(0, 40) || 'untitled'})`;
    check(Number.isInteger(p.year) && p.year >= 1990 && p.year <= 2100, `${label}: invalid publication year "${p.year}".`);
    check(Boolean(p.title), `${label}: "title" is required.`);
    check(Boolean(p.venue), `${label}: "venue" (journal name) is required.`);
    check(isValidUrlOrInternal(p.url), `${label}: "url" ("${p.url}") must be a valid DOI or web URL.`);
    if (p.id) {
      warn(!seenIds.has(p.id), `${label}: duplicate publication id "${p.id}".`);
      seenIds.add(p.id);
    }
  }

  // Home default molecule
  check(molIds.has(content.home?.hero?.defaultMolecule), `content/home.json: "hero.defaultMolecule" ("${content.home?.hero?.defaultMolecule}") not found in content/molecules.json.`);

  return { ok: errors.length === 0, errors, warnings };
}

// Allow running directly via `npm run validate`
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const result = validateContent();
  for (const w of result.warnings) console.warn(`WARN: ${w}`);
  if (!result.ok) {
    for (const e of result.errors) console.error(`ERROR: ${e}`);
    console.error(`\nContent validation failed with ${result.errors.length} error(s).`);
    process.exit(1);
  }
  console.log(`Content validation passed (${result.warnings.length} warning(s)).`);
}
