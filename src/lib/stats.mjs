/**
 * Auto-computes every dynamic count, year range, and topic distribution
 * from the JSON content files so the client never updates numbers in
 * multiple places.
 */
export function computeStats(content) {
  const { site, research, pi, people, publications, news, media, gallery, join } = content;

  const totalPubs = publications.length;
  const pubYears = publications.map(p => p.year).filter(Number.isFinite);
  const minYear = pubYears.length ? Math.min(...pubYears) : new Date().getFullYear();
  const maxYear = pubYears.length ? Math.max(...pubYears) : new Date().getFullYear();
  const copyrightYear = Math.max(maxYear, new Date().getFullYear());

  // Dynamic relative year cutoffs anchored to latest publication year
  const filterCutoffs = {
    '3y': maxYear - 2,
    '5y': maxYear - 4,
    '10y': maxYear - 9
  };

  // Topic counts computed live from publications
  const topicCounts = new Map();
  for (const p of publications) {
    for (const t of p.themes || []) {
      topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
    }
  }

  const configuredMeta = site.topicMeta || [];
  const seen = new Set();
  const topicTotals = configuredMeta.map(m => {
    seen.add(m.name);
    return {
      name: m.name,
      color: m.color,
      count: topicCounts.get(m.name) || 0
    };
  });
  for (const [name, count] of topicCounts.entries()) {
    if (!seen.has(name)) {
      topicTotals.push({ name, color: 'var(--accent-indigo)', count });
    }
  }

  const facultyCount = (people.faculty || []).length;
  const phdCount = (people.phd || []).length;
  const staffCount = (people.staff || []).length;
  const currentMembers = facultyCount + phdCount + staffCount;
  const alumniCount = (people.alumni || []).length;

  const patentsCount = (pi.patents || []).length;
  const honoursCount = (pi.honours || []).length;
  const projectsCount = (pi.projects || []).length;
  const sponsoredProjectsTotal = Number(site.metrics?.sponsoredProjectsTotal || projectsCount);

  const nationalCount = (join.nationalInstitutions || []).length;
  const internationalCount = (join.internationalInstitutions || []).length;
  const industryCount = (join.industryPartners || []).length;
  const collaboratorsTotal = nationalCount + internationalCount + industryCount;

  const galleryPhotoCount = (gallery.albums || []).reduce((sum, a) => sum + (a.photos || []).length, 0);
  const journalCoversCount = (gallery.journalCovers || []).length;

  return {
    totalPubs,
    minYear,
    maxYear,
    copyrightYear,
    filterCutoffs,
    topicTotals,
    themesCount: (research.themes || []).length,
    facultyCount,
    phdCount,
    staffCount,
    currentMembers,
    alumniCount,
    patentsCount,
    honoursCount,
    projectsCount,
    sponsoredProjectsTotal,
    newsCount: news.length,
    mediaCount: media.length,
    galleryPhotoCount,
    journalCoversCount,
    nationalCount,
    internationalCount,
    industryCount,
    collaboratorsTotal
  };
}
