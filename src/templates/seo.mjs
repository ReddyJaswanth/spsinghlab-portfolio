import { SITE, RESEARCH_THEMES, NEWS } from '../data/lab.mjs';
import { ALL_PUBS } from '../data/publications.mjs';

const esc = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

export function buildSeoHead({ routePath, title, description, breadcrumbs = [], includeArticles = false }) {
  const canonical = `${SITE.url}${routePath}`;
  const ogImage = 'https://static.wixstatic.com/media/7aac19_c0c4b4a6376e4ccfa312fe543708028d~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_82/7aac19_c0c4b4a6376e4ccfa312fe543708028d~mv2.jpg';

  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.fullName,
      description: SITE.tagline,
      inLanguage: 'en'
    },
    {
      '@type': 'ResearchOrganization',
      '@id': `${SITE.url}/#org`,
      name: `${SITE.name} — ${SITE.shortTitle}`,
      alternateName: 'Surya Prakash Singh Research Group, CSIR-IICT',
      url: `${SITE.url}/`,
      email: SITE.mail,
      telephone: SITE.phone,
      parentOrganization: {
        '@type': 'Organization',
        name: 'CSIR–Indian Institute of Chemical Technology (CSIR-IICT)',
        url: SITE.iict
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Uppal Road, near Habsiguda Metro Station',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500007',
        addressCountry: 'IN'
      },
      member: { '@id': `${SITE.url}/#pi` }
    },
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#pi`,
      name: 'Dr. Surya Prakash Singh',
      honorificPrefix: 'Dr.',
      honorificSuffix: 'FRSC, FNASc',
      jobTitle: 'Senior Principal Scientist (Scientist-F)',
      affiliation: {
        '@type': 'Organization',
        name: 'CSIR–Indian Institute of Chemical Technology'
      },
      email: SITE.mail,
      url: `${SITE.url}/pi/`,
      sameAs: [SITE.scholar, SITE.orcid]
    }
  ];

  if (breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${SITE.url}${b.path}`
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
        numberOfItems: ALL_PUBS.length,
        itemListElement: ALL_PUBS.slice(0, 10).map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'ScholarlyArticle',
            headline: p.t,
            datePublished: String(p.y),
            isPartOf: { '@type': 'Periodical', name: p.v },
            sameAs: p.u,
            author: p.a.map(name => ({ '@type': 'Person', name }))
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
  <meta name="theme-color" content="#060919" media="(prefers-color-scheme: dark)">
  <meta name="theme-color" content="#f3f5fc" media="(prefers-color-scheme: light)">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE.fullName)}">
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

export function getRouteMeta(routePath) {
  if (routePath === '/') {
    return {
      title: 'SPS Labs · Organic Synthesis & Catalysis · CSIR-IICT Hyderabad',
      description: 'SPS Labs at CSIR-IICT Hyderabad (Dr. S. P. Singh): π-conjugated organic solar cells, perovskite HTMs, photoredox catalysis, BODIPY sensors & nanohoops.',
      breadcrumbs: [{ name: 'Home', path: '/' }]
    };
  }
  if (routePath === '/research/') {
    return {
      title: 'Research Themes · SPS Labs · CSIR-IICT',
      description: 'Five π-conjugated materials themes at SPS Labs: organic solar cells, perovskite HTMs, photoredox catalysis, BODIPY sensors, and nanohoops.',
      breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research/' }]
    };
  }
  if (routePath.startsWith('/research/')) {
    const slug = routePath.replace('/research/', '').replace(/\/$/, '');
    const theme = RESEARCH_THEMES.find(r => r.slug === slug);
    return {
      title: `${theme.title} · Research · SPS Labs`,
      description: `${theme.title} at SPS Labs (CSIR-IICT): ${theme.keyResult}`.slice(0, 158),
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Research', path: '/research/' },
        { name: theme.title, path: routePath }
      ]
    };
  }
  if (routePath.startsWith('/news/') && routePath !== '/news/') {
    const slug = routePath.replace('/news/', '').replace(/\/$/, '');
    const item = NEWS.find(n => n.slug === slug);
    return {
      title: `${item.title} · News · SPS Labs`,
      description: item.summary.slice(0, 158),
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'News', path: '/news/' },
        { name: item.title, path: routePath }
      ]
    };
  }
  const map = {
    '/pi/': ['Principal Investigator · Dr. Surya Prakash Singh, FRSC · SPS Labs', 'Biography, education, career, 23+ honours (FNASc, MRSI, CRSI, FRSC), 8 patents, books & projects of Dr. Surya Prakash Singh at CSIR-IICT.'],
    '/publications/': ['Publications (255 Papers) · SPS Labs · CSIR-IICT', 'Complete 255 peer-reviewed publications of SPS Labs at CSIR-IICT: 11,000 citations, h-index 49, i10-index 281, filters & BibTeX export.'],
    '/people/': ['People & Alumni · SPS Labs · CSIR-IICT', '16 researchers and 16 PhD alumni of the Organic Synthesis & Catalysis Lab at CSIR-IICT across India, South Korea, Taiwan, and Poland.'],
    '/news/': ['News & Media Coverage · SPS Labs · CSIR-IICT', 'Awards, landmark publications, events, and national press coverage of Dr. Surya Prakash Singh and SPS Labs.'],
    '/gallery/': ['Lab Gallery · SPS Labs · CSIR-IICT', 'Photographs from SPS Labs at CSIR-IICT Hyderabad: Samyukth posters, thesis defences, alumni visits, and celebrations.'],
    '/join/': ['Join & Collaborate · SPS Labs · CSIR-IICT', 'PhD (AcSIR), postdoctoral, project openings and 28 national/international/industry collaborations at CSIR-IICT Hyderabad.']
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
