import { SITE } from '../data/lab.mjs';
import { buildSeoHead, getRouteMeta } from './seo.mjs';

const NAV_ITEMS = [
  { href: '/research/', label: 'Research', key: 'research' },
  { href: '/pi/', label: 'PI', key: 'pi' },
  { href: '/publications/', label: 'Publications', key: 'publications' },
  { href: '/people/', label: 'People', key: 'people' },
  { href: '/news/', label: 'News', key: 'news' },
  { href: '/gallery/', label: 'Gallery', key: 'gallery' },
  { href: '/join/', label: 'Join', key: 'join' }
];

export function labLogoSvg() {
  return `<svg class="brand-mark" width="38" height="38" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="sps-grad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--accent-cyan)"/>
        <stop offset="55%" stop-color="var(--accent-indigo)"/>
        <stop offset="100%" stop-color="var(--accent-solar)"/>
      </linearGradient>
    </defs>
    <polygon class="logo-hex" points="32,10 51,21 51,43 32,54 13,43 13,21" stroke="url(#sps-grad)" stroke-width="2.6" stroke-linejoin="round"/>
    <path class="logo-pi" d="M32 16.5 L45.5 24.3 M45.5 39.7 L32 47.5 M18.5 39.7 L18.5 24.3" stroke="var(--accent-indigo)" stroke-width="2" stroke-linecap="round"/>
    <ellipse class="logo-orbit" cx="32" cy="32" rx="25" ry="11" transform="rotate(-28 32 32)" stroke="var(--accent-cyan)" stroke-width="1.7" stroke-dasharray="102 24" stroke-linecap="round"/>
    <circle cx="51" cy="21" r="3.4" fill="var(--accent-solar)"/>
    <circle cx="13" cy="43" r="3.4" fill="var(--accent-cyan)"/>
    <circle cx="32" cy="32" r="4.2" fill="var(--ink)"/>
  </svg>`;
}

export function renderLayout({ routePath, bodyHtml, criticalCss, mainCssPath, mainJsPath, molJsPath, hasMol3d = false }) {
  const seoMeta = getRouteMeta(routePath);
  const seoHead = buildSeoHead({ routePath, ...seoMeta });
  const activeKey = routePath === '/' ? '' : routePath.split('/')[1];

  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  ${seoHead}
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://static.wixstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"></noscript>
  <script>(function(){try{var t=localStorage.getItem('sps-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}var h=location.hash;if(h&&h.indexOf('#/')===0){var p=h.slice(1).replace(/\\/$/,'')+'/';if(p!=='/')location.replace(p);}}catch(e){}})();</script>
  <style id="critical-css">${criticalCss}</style>
  <link rel="preload" href="${mainCssPath}" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="${mainCssPath}"></noscript>
  ${hasMol3d ? `<link rel="modulepreload" href="${molJsPath}">` : ''}
</head>
<body${hasMol3d ? ` data-mol-module="${molJsPath}"` : ''}>
  <div class="ambient-lattice" aria-hidden="true"></div>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="wrap nav-inner">
      <a class="brand" href="/">
        ${labLogoSvg()}
        <span class="brand-text">
          <strong>SPS Labs</strong>
          <small>CSIR–IICT</small>
        </span>
      </a>
      <nav id="site-nav" class="site-nav" aria-label="Primary navigation">
        <ul>
          ${NAV_ITEMS.map(item => `<li><a href="${item.href}"${activeKey === item.key ? ' aria-current="page" class="cur"' : ''}>${item.label}</a></li>`).join('')}
        </ul>
      </nav>
      <div class="nav-actions">
        <button id="theme-toggle" class="icon-btn" type="button" aria-label="Switch to light theme" aria-pressed="false">
          <span class="theme-dot" aria-hidden="true"></span>
          <span class="theme-label">Light</span>
        </button>
        <button id="menu-toggle" class="menu-btn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="site-nav">
          <span></span><span></span>
        </button>
      </div>
    </div>
  </header>
  <main id="main-content" tabindex="-1">
    ${bodyHtml}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-columns">
        <div class="footer-col footer-brand-col">
          <div class="brand-inline">
            ${labLogoSvg()}
            <div>
              <strong>SPS Labs</strong>
              <div class="mono footer-sub-tag">Organic Synthesis &amp; Catalysis Lab</div>
            </div>
          </div>
          <p class="footer-desc">Department of Polymers &amp; Functional Materials, CSIR–Indian Institute of Chemical Technology (CSIR–IICT), Hyderabad.</p>
          <div class="footer-ext-row">
            <a class="footer-pill" href="${SITE.scholar}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>
            <a class="footer-pill" href="${SITE.orcid}" target="_blank" rel="noopener noreferrer">ORCID ↗</a>
            <a class="footer-pill" href="${SITE.iict}" target="_blank" rel="noopener noreferrer">CSIR–IICT ↗</a>
          </div>
        </div>

        <div class="footer-col">
          <h2 class="footer-heading">Research</h2>
          <ul class="footer-list">
            <li><a href="/research/">Research Overview</a></li>
            <li><a href="/research/organic-solar-cells/">Organic &amp; Indoor Photovoltaics</a></li>
            <li><a href="/research/perovskite-hole-transport/">Perovskite HTMs</a></li>
            <li><a href="/research/photoredox-catalysis/">Photoredox Catalysis</a></li>
            <li><a href="/research/dyes-and-sensors/">Fluorescent Dyes &amp; Sensors</a></li>
            <li><a href="/research/nanohoops/">Nanohoops &amp; Macrocycles</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h2 class="footer-heading">Laboratory</h2>
          <ul class="footer-list">
            <li><a href="/pi/">Principal Investigator</a></li>
            <li><a href="/publications/">255 Publications</a></li>
            <li><a href="/people/">People &amp; Alumni</a></li>
            <li><a href="/news/">News &amp; Media</a></li>
            <li><a href="/gallery/">Lab Gallery</a></li>
            <li><a href="/join/">Join &amp; Collaborate</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h2 class="footer-heading">Contact</h2>
          <address class="footer-address">
            <div><a href="mailto:${SITE.mail}">${SITE.mail}</a></div>
            <div>${SITE.phone}</div>
            <div>Uppal Road, near Habsiguda Metro Station</div>
            <div>Hyderabad, Telangana 500007, India</div>
          </address>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 SPS Labs · CSIR–Indian Institute of Chemical Technology</span>
        <a class="footer-top" href="#main-content">Back to top ↑</a>
      </div>
    </div>
  </footer>
  <div id="lb" class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Laboratory photograph viewer">
    <button type="button" class="lb-close" aria-label="Close viewer">✕</button>
    <button type="button" class="lb-prev" aria-label="Previous photograph">‹</button>
    <figure class="lb-stage">
      <img id="lb-img" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt="">
      <figcaption id="lb-cap"></figcaption>
    </figure>
    <button type="button" class="lb-next" aria-label="Next photograph">›</button>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>
  <script type="module" src="${mainJsPath}"></script>
</body>
</html>`;
}
