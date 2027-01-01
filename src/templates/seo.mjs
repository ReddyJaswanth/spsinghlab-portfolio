import { esc } from '../lib/html.mjs';
import { resolveAbsoluteImageUrl } from '../lib/media.mjs';

export function buildSeoHead({ routePath, content, title, description, breadcrumbs = [], includeArticles = false }) {
  const { site, publications } = content;
  const canonical = `${site.url}${routePath}`;
  const ogImage = resolveAbsoluteImageUrl(site.defaultOgImage, site.url);

  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.fullName,
      description: site.tagline,
      inLanguage: 'en'
    },
    {
      '@type': 'ResearchOrganization',
      '@id': `${site.url}/#org`,
      name: `${site.name} — ${site.shortTitle}`,
      alternateName: 'Surya Prakash Singh Research Group, CSIR-IICT',
      url: `${site.url}/`,
      email: site.contact.email,
      telephone: site.contact.phone,
      parentOrganization: {
        '@type': 'Organization',
        name: 'CSIR–Indian Institute of Chemical Technology (CSIR-IICT)',
        url: site.links.iict
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.contact.streetAddress,
        addressLocality: site.contact.locality,
        addressRegion: site.contact.region,
        postalCode: site.contact.postalCode,
        addressCountry: site.contact.country
      },
      member: { '@id': `${site.url}/#pi` }
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#pi`,
      name: 'Dr. Surya Prakash Singh',
      honorificPrefix: 'Dr.',
      honorificSuffix: 'FRSC, FNASc',
      jobTitle: content.pi.title,
      affiliation: {
        '@type': 'Organization',
        name: 'CSIR–Indian Institute of Chemical Technology'
      },
      email: site.contact.email,
      url: `${site.url}/profile/`,
      sameAs: [site.links.scholar, site.links.orcid]
    }
  ];

  if (breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${site.url}${b.path}`
      }))
    });
  }

  if (includeArticles) {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonical}#collection`,
      url: canonical,
      name: title,
      description,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: publications.length,
        itemListElement: publications.slice(0, 10).map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'ScholarlyArticle',
            headline: p.title,
            datePublished: String(p.year),
            isPartOf: { '@type': 'Periodical', name: p.venue },
            sameAs: p.url,
            author: (p.authors || []).map(name => ({ '@type': 'Person', name }))
          }
        }))
      }
    });
  }

  const ldJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });

  return `
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="author" content="Dr. Surya Prakash Singh, CSIR-IICT">
  <meta name="theme-color" content="${esc(site.themeColorDark || '#060919')}" media="(prefers-color-scheme: dark)">
  <meta name="theme-color" content="${esc(site.themeColorLight || '#f3f5fc')}" media="(prefers-color-scheme: light)">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.fullName)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <script type="application/ld+json">${ldJson}</script>`;
}

export function getRouteMeta(routePath, content, stats) {
  const { site, research, news } = content;
  if (routePath === '/') {
    return {
      title: `${site.name} · Organic Synthesis & Catalysis · CSIR-IICT Hyderabad`,
      description: `${site.name} at CSIR-IICT Hyderabad (Dr. S. P. Singh): π-conjugated organic solar cells, perovskite HTMs, photoredox catalysis, BODIPY sensors & nanohoops.`,
      breadcrumbs: [{ name: 'Home', path: '/' }]
    };
  }
  if (routePath === '/research/') {
    return {
      title: `Research Themes · ${site.name} · CSIR-IICT`,
      description: `${stats.themesCount} π-conjugated molecules themes at ${site.name}: organic solar cells, perovskite HTMs, photoredox catalysis, BODIPY sensors, and nanohoops.`,
      breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research/' }]
    };
  }
  if (routePath.startsWith('/research/')) {
    const slug = routePath.replace('/research/', '').replace(/\/$/, '');
    const theme = research.themes.find(r => r.slug === slug);
    return {
      title: `${theme.title} · Research · ${site.name}`,
      description: `${theme.title} at ${site.name} (CSIR-IICT): ${theme.keyResult}`.slice(0, 158),
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Research', path: '/research/' },
        { name: theme.title, path: routePath }
      ]
    };
  }
  if (routePath.startsWith('/news/') && routePath !== '/news/') {
    const slug = routePath.replace('/news/', '').replace(/\/$/, '');
    const item = news.find(n => n.slug === slug);
    return {
      title: `${item.title} · News · ${site.name}`,
      description: item.summary.slice(0, 158),
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'News', path: '/news/' },
        { name: item.title, path: routePath }
      ]
    };
  }

  const map = {
    '/profile/': [
      `Profile · ${site.piName} · ${site.name}`,
      `Biography, education, career, ${stats.honoursCount} honours (FNASc, MRSI, CRSI, FRSC), ${stats.patentsCount} patents, books & projects of Dr. Surya Prakash Singh at CSIR-IICT.`
    ],
    '/publications/': [
      `Publications (${stats.totalPubs} Papers) · ${site.name} · CSIR-IICT`,
      `Complete ${stats.totalPubs} peer-reviewed publications of ${site.name} at CSIR-IICT: ${site.metrics.citations} citations, h-index ${site.metrics.hIndex}, i10-index ${site.metrics.i10Index}, filters & BibTeX export.`
    ],
    '/people/': [
      `People & Alumni · ${site.name} · CSIR-IICT`,
      `${stats.currentMembers} researchers and ${stats.alumniCount} PhD alumni of the ${site.shortTitle} at CSIR-IICT across India, South Korea, Taiwan, and Poland.`
    ],
    '/news/': [
      `News & Media Coverage · ${site.name} · CSIR-IICT`,
      `Awards, landmark publications, events, and national press coverage of Dr. Surya Prakash Singh and ${site.name}.`
    ],
    '/gallery/': [
      `Lab Gallery · ${site.name} · CSIR-IICT`,
      `Photographs from ${site.name} at CSIR-IICT Hyderabad: Samyukth posters, thesis defences, alumni visits, and celebrations.`
    ],
    '/join/': [
      `Join & Collaborate · ${site.name} · CSIR-IICT`,
      `PhD (AcSIR), postdoctoral, project openings and ${stats.collaboratorsTotal} national, international, and industry collaborations at CSIR-IICT Hyderabad.`
    ]
  };
  const [title, description] = map[routePath];
  const label = title.split(' · ')[0];
  return {
    title,
    description,
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: label, path: routePath }],
    includeArticles: routePath === '/publications/'
  };
}
