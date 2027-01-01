/**
 * Optional helper: downloads external images (Wix / spslabs.launchport.in)
 * into public/images/ and rewrites content/*.json to use local paths so the
 * lab owns 100% of its images with zero external hosting dependency.
 *
 * Usage: npm run download-images
 */
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR, PUBLIC_DIR } from '../src/lib/content.mjs';
import { isWixId, isExternalUrl, wixResize } from '../src/lib/media.mjs';

function slugifyFile(str, fallback = 'image') {
  return String(str || fallback)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || fallback;
}

function getExt(value) {
  const m = String(value).match(/\.(webp|jpe?g|png|gif)(\?.*)?$/i);
  if (!m) return '.jpg';
  const ext = m[1].toLowerCase();
  return ext === 'jpeg' ? '.jpg' : `.${ext}`;
}

async function downloadFile(url, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  if (fs.existsSync(destPath)) return true;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  return true;
}

async function migrateImageField(value, folder, baseName) {
  if (!value || (!isWixId(value) && !isExternalUrl(value))) return value;
  const ext = getExt(value);
  const fileName = `${slugifyFile(baseName)}${ext}`;
  const relWebPath = `/images/${folder}/${fileName}`;
  const destPath = path.join(PUBLIC_DIR, 'images', folder, fileName);
  const downloadUrl = isWixId(value) ? wixResize(value, 1400, 1050, 88) : value;

  try {
    await downloadFile(downloadUrl, destPath);
    console.log(`Saved ${relWebPath}`);
    return relWebPath;
  } catch (err) {
    console.warn(`Skipped ${value}: ${err.message}`);
    return value;
  }
}

async function run() {
  // PI portraits
  const piPath = path.join(CONTENT_DIR, 'pi.json');
  const pi = JSON.parse(fs.readFileSync(piPath, 'utf8'));
  for (const [key, item] of Object.entries(pi.portraits || {})) {
    item.image = await migrateImageField(item.image, 'pi', key);
  }
  fs.writeFileSync(piPath, JSON.stringify(pi, null, 2) + '\n', 'utf8');

  // People photos
  const peoplePath = path.join(CONTENT_DIR, 'people.json');
  const people = JSON.parse(fs.readFileSync(peoplePath, 'utf8'));
  if (people.groupPhoto?.image) {
    people.groupPhoto.image = await migrateImageField(people.groupPhoto.image, 'people', 'group-photo');
  }
  for (const group of ['faculty', 'phd', 'staff', 'alumni']) {
    for (const p of people[group] || []) {
      p.photo = await migrateImageField(p.photo, 'people', p.name);
    }
  }
  fs.writeFileSync(peoplePath, JSON.stringify(people, null, 2) + '\n', 'utf8');

  // Gallery & Journal Covers
  const galPath = path.join(CONTENT_DIR, 'gallery.json');
  const gallery = JSON.parse(fs.readFileSync(galPath, 'utf8'));
  for (const [i, c] of (gallery.journalCovers || []).entries()) {
    c.image = await migrateImageField(c.image, 'covers', `cover-${i + 1}-${c.caption}`);
  }
  for (const album of gallery.albums || []) {
    for (const [i, p] of (album.photos || []).entries()) {
      p.image = await migrateImageField(p.image, `gallery/${slugifyFile(album.title)}`, `${i + 1}-${p.caption}`);
    }
  }
  fs.writeFileSync(galPath, JSON.stringify(gallery, null, 2) + '\n', 'utf8');

  // Default OG image
  const sitePath = path.join(CONTENT_DIR, 'site.json');
  const site = JSON.parse(fs.readFileSync(sitePath, 'utf8'));
  site.defaultOgImage = await migrateImageField(site.defaultOgImage, 'people', 'group-photo');
  fs.writeFileSync(sitePath, JSON.stringify(site, null, 2) + '\n', 'utf8');

  console.log('Done. Run "npm run build" to rebuild with local images.');
}

run();
