import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

import { ROOT, PUBLIC_DIR, ADMIN_DIR, loadContent, toCompactPub } from '../src/lib/content.mjs';
import { computeStats } from '../src/lib/stats.mjs';
import { validateContent } from '../src/lib/validate.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import { renderHome } from '../src/templates/pages/home.mjs';
import { renderResearchOverview, renderResearchDetail } from '../src/templates/pages/research.mjs';
import { renderPi } from '../src/templates/pages/pi.mjs';
import { renderPublications } from '../src/templates/pages/publications.mjs';
import { renderPeople } from '../src/templates/pages/people.mjs';
import { renderNews, renderNewsDetail } from '../src/templates/pages/news.mjs';
import { renderGallery } from '../src/templates/pages/gallery.mjs';
import { renderJoin } from '../src/templates/pages/join.mjs';

const DIST = path.join(ROOT, 'dist');
const ASSETS_DIR = path.join(DIST, 'assets');

function hashContent(str) {
  return crypto.createHash('sha256').update(str).digest('hex').slice(0, 8);
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

function compactJs(js) {
  // Strip only standalone comment lines and standalone /* ... */ blocks
  // so URLs ("https://") and regex literals inside code stay completely intact.
  const withoutStandaloneBlocks = js.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '');
  return withoutStandaloneBlocks
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('//'))
    .join('\n');
}

function makeSourceMap(fileName, sourceName, sourceContent) {
  return JSON.stringify({
    version: 3,
    file: fileName,
    sources: [sourceName],
    sourcesContent: [sourceContent],
    names: [],
    mappings: 'AAAA'
  });
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDirIfExists(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.cpSync(src, dest, { recursive: true });
}

function writeRoute(routePath, html) {
  const outDir = routePath === '/' ? DIST : path.join(DIST, routePath.slice(1, -1));
  ensureDir(outDir);
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

function build() {
  const content = loadContent();
  const validation = validateContent(content);
  for (const w of validation.warnings) console.warn(`WARN: ${w}`);
  if (!validation.ok) {
    for (const e of validation.errors) console.error(`ERROR: ${e}`);
    console.error(`\nBuild stopped: ${validation.errors.length} content validation error(s).`);
    process.exit(1);
  }

  const stats = computeStats(content);
  const { site, research, news, publications, moleculesData } = content;

  fs.rmSync(DIST, { recursive: true, force: true });
  ensureDir(ASSETS_DIR);

  // 1. Stylesheets
  const criticalRaw = fs.readFileSync(path.join(ROOT, 'src/styles/critical.css'), 'utf8');
  const criticalCss = minifyCss(criticalRaw);

  const mainCssRaw = fs.readFileSync(path.join(ROOT, 'src/styles/main.css'), 'utf8');
  const mainCssMin = minifyCss(mainCssRaw);
  const cssHash = hashContent(mainCssMin);
  const cssFile = `main.${cssHash}.min.css`;
  fs.writeFileSync(path.join(ASSETS_DIR, cssFile), `${mainCssMin}\n/*# sourceMappingURL=${cssFile}.map */`, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, `${cssFile}.map`), makeSourceMap(cssFile, 'src/styles/main.css', mainCssRaw), 'utf8');

  // 2. JavaScript bundles (self-contained ES modules + source maps)
  const mainJsRaw = fs.readFileSync(path.join(ROOT, 'src/js/main.mjs'), 'utf8');
  const mainJsMin = compactJs(mainJsRaw);
  const mainJsHash = hashContent(mainJsMin);
  const mainJsFile = `main.${mainJsHash}.min.js`;
  fs.writeFileSync(path.join(ASSETS_DIR, mainJsFile), `${mainJsMin}\n//# sourceMappingURL=${mainJsFile}.map`, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, `${mainJsFile}.map`), makeSourceMap(mainJsFile, 'src/js/main.mjs', mainJsRaw), 'utf8');

  const molJsRaw = fs.readFileSync(path.join(ROOT, 'src/js/mol3d.mjs'), 'utf8');
  const molJsBody = molJsRaw
    .replace(/^import\s+moleculesConfig\s+from\s+['"][^'"]+['"][^\n]*;\s*/m, '')
    .replace(/^const\s+MOLECULES\s*=[^\n]*;\s*/m, '')
    .replace(/^const\s+ATOM_STYLE\s*=[^\n]*;\s*/m, '');
  const molJsBundled =
    `const MOLECULES=${JSON.stringify(moleculesData.molecules)};\n` +
    `const ATOM_STYLE=${JSON.stringify(moleculesData.atomStyles)};\n` +
    molJsBody;
  const molJsMin = compactJs(molJsBundled);
  const molJsHash = hashContent(molJsMin);
  const molJsFile = `mol3d.${molJsHash}.min.js`;
  fs.writeFileSync(path.join(ASSETS_DIR, molJsFile), `${molJsMin}\n//# sourceMappingURL=${molJsFile}.map`, 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, `${molJsFile}.map`), makeSourceMap(molJsFile, 'src/js/mol3d.mjs', molJsRaw), 'utf8');

  // 3. Complete publications JSON payload for lazy search/filter
  const pubsJsonStr = JSON.stringify(publications.map(toCompactPub));
  const pubsHash = hashContent(pubsJsonStr);
  const pubsJsonFile = `pubs.${pubsHash}.json`;
  fs.writeFileSync(path.join(ASSETS_DIR, pubsJsonFile), pubsJsonStr, 'utf8');

  // 4. Static public assets (images/, favicon.svg) & visual CMS (/admin/)
  copyDirIfExists(path.join(PUBLIC_DIR, 'images'), path.join(DIST, 'images'));
  const faviconSrc = fs.existsSync(path.join(PUBLIC_DIR, 'favicon.svg'))
    ? path.join(PUBLIC_DIR, 'favicon.svg')
    : path.join(ROOT, 'src/assets/favicon.svg');
  fs.copyFileSync(faviconSrc, path.join(ASSETS_DIR, 'favicon.svg'));
  copyDirIfExists(ADMIN_DIR, path.join(DIST, 'admin'));

  fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify({
    name: site.fullName,
    short_name: site.name,
    start_url: '/',
    display: 'standalone',
    background_color: site.themeColorDark || '#060919',
    theme_color: '#14f1c9',
    icons: [{ src: '/assets/favicon.svg', sizes: 'any', type: 'image/svg+xml' }]
  }, null, 2), 'utf8');

  // 5. Pre-render all routes dynamically from content/
  const shared = {
    content,
    stats,
    criticalCss,
    mainCssPath: `/assets/${cssFile}`,
    mainJsPath: `/assets/${mainJsFile}`,
    molJsPath: `/assets/${molJsFile}`
  };

  const routes = [
    { path: '/', html: renderHome(content, stats), hasMol3d: true, priority: '1.0' },
    { path: '/research/', html: renderResearchOverview(content, stats), hasMol3d: false, priority: '0.9' },
    ...research.themes.map(theme => ({
      path: `/research/${theme.slug}/`,
      html: renderResearchDetail(theme, content, stats),
      hasMol3d: true,
      priority: '0.8'
    })),
    { path: '/profile/', html: renderPi(content, stats), hasMol3d: false, priority: '0.9' },
    { path: '/publications/', html: renderPublications(content, stats, `/assets/${pubsJsonFile}`), hasMol3d: false, priority: '0.9' },
    { path: '/people/', html: renderPeople(content, stats), hasMol3d: false, priority: '0.8' },
    { path: '/news/', html: renderNews(content), hasMol3d: false, priority: '0.7' },
    ...news.map(item => ({
      path: `/news/${item.slug}/`,
      html: renderNewsDetail(item),
      hasMol3d: false,
      priority: '0.6'
    })),
    { path: '/gallery/', html: renderGallery(content), hasMol3d: false, priority: '0.6' },
    { path: '/join/', html: renderJoin(content, stats), hasMol3d: false, priority: '0.8' }
  ];

  // Legacy /pi/ & /sp-singh/ alias redirects -> /profile/
  const profileRedirect = '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/profile/"><link rel="canonical" href="' +
    site.url +
    '/profile/"><title>Redirecting to Profile</title><script>location.replace("/profile/");</script>';
  writeRoute('/pi/', profileRedirect);
  writeRoute('/sp-singh/', profileRedirect);

  for (const r of routes) {
    const pageHtml = renderLayout({
      routePath: r.path,
      bodyHtml: r.html,
      hasMol3d: r.hasMol3d,
      ...shared
    });
    writeRoute(r.path, pageHtml);
  }

  // 6. robots.txt, sitemap.xml & hosting headers
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`, 'utf8');

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url><loc>${site.url}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  const headersTxt = `/assets/*
  Cache-Control: public, max-age=31536000, immutable

/images/*
  Cache-Control: public, max-age=604800

/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Cross-Origin-Opener-Policy: same-origin
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://static.wixstatic.com https://spslabs.launchport.in; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; upgrade-insecure-requests

/admin/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self' https://unpkg.com https://api.github.com https://github.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com; style-src 'self' 'unsafe-inline' https://unpkg.com https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https://api.github.com https://github.com https://raw.githubusercontent.com; frame-ancestors 'none'
`;
  fs.writeFileSync(path.join(DIST, '_headers'), headersTxt, 'utf8');

  const kb = n => (Buffer.byteLength(n, 'utf8') / 1024).toFixed(2);
  console.log(`Built ${routes.length} routes to dist/ (${stats.totalPubs} publications, ${stats.currentMembers} members, ${stats.alumniCount} alumni)`);
  console.log(`  critical.css (inlined): ${kb(criticalCss)} KB`);
  console.log(`  ${cssFile}: ${kb(mainCssMin)} KB`);
  console.log(`  ${mainJsFile}: ${kb(mainJsMin)} KB`);
  console.log(`  ${molJsFile}: ${kb(molJsMin)} KB`);
}

build();
