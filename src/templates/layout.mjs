import { esc } from '../lib/html.mjs';
import { buildSeoHead, getRouteMeta } from './seo.mjs';

export function labLogoSvg() {
  return `<svg class="brand-mark" width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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

export function renderLayout({ routePath, bodyHtml, content, stats, criticalCss, mainCssPath, mainJsPath, molJsPath, hasMol3d = false }) {
  const { site } = content;
  const seoMeta = getRouteMeta(routePath, content, stats);
  const seoHead = buildSeoHead({ routePath, content, ...seoMeta });
  const activeKey = routePath === '/' ? '' : routePath.split('/')[1];

  const navItems = site.nav || [];
  const footer = site.footer || {};
  const researchLinks = footer.researchLinks || [];
  const labLinks = footer.labLinks || [];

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
          <strong>${esc(site.name)}</strong>
          <small>${esc(site.brandTag || 'CSIR–IICT')}</small>
        </span>
      </a>
      <nav id="site-nav" class="site-nav" aria-label="Primary navigation">
        <ul>
          ${navItems.map(item => `<li><a href="${esc(item.href)}"${activeKey === item.key ? ' aria-current="page" class="cur"' : ''}>${esc(item.label)}</a></li>`).join('')}
        </ul>
      </nav>
      <div class="nav-actions">
        <button id="theme-toggle" class="icon-btn" type="button" aria-label="Switch to light theme" aria-pressed="false">
          <svg class="theme-icon icon-sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
          </svg>
          <svg class="theme-icon icon-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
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
              <strong>${esc(site.name)}</strong>
              <div class="mono footer-sub-tag">${esc(site.shortTitle)}</div>
            </div>
          </div>
          <p class="footer-desc">${esc(footer.description)}</p>
          <div class="footer-ext-row">
            <a class="footer-pill" href="${esc(site.links.scholar)}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>
            <a class="footer-pill" href="${esc(site.links.orcid)}" target="_blank" rel="noopener noreferrer">ORCID ↗</a>
            <a class="footer-pill" href="${esc(site.links.iict)}" target="_blank" rel="noopener noreferrer">CSIR–IICT ↗</a>
          </div>
        </div>

        <div class="footer-col">
          <h2 class="footer-heading">Research</h2>
          <ul class="footer-list">
            ${researchLinks.map(l => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}
          </ul>
        </div>

        <div class="footer-col">
          <h2 class="footer-heading">Laboratory</h2>
          <ul class="footer-list">
            ${labLinks.map(l => `<li><a href="${esc(l.href)}">${l.includePubCount ? `${stats.totalPubs} ` : ''}${esc(l.label)}</a></li>`).join('')}
          </ul>
        </div>

        <div class="footer-col">
          <h2 class="footer-heading">Contact</h2>
          <address class="footer-address">
            <div><a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></div>
            <div>${esc(site.contact.phone)}</div>
            <div>${esc(site.contact.streetAddress)}</div>
            <div>${esc(site.contact.locality)}, ${esc(site.contact.region)} ${esc(site.contact.postalCode)}, India</div>
          </address>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${stats.copyrightYear} ${esc(footer.copyrightHolder)}</span>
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
    <div class="lb-mobile-nav">
      <button type="button" class="lb-prev" aria-label="Previous photograph">‹ Prev</button>
      <button type="button" class="lb-next" aria-label="Next photograph">Next ›</button>
    </div>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>
  <script type="module" src="${mainJsPath}"></script>
</body>
</html>`;
}
