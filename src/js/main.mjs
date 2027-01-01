const $ = s => document.querySelector(s);

function showToast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.hidden = true; }, 2200);
}

/* 1. Theme Toggle */
function initTheme() {
  const btn = $('#theme-toggle');
  if (!btn) return;
  const sync = theme => {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(!isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    const lbl = btn.querySelector('.theme-label');
    if (lbl) lbl.textContent = isDark ? 'Light' : 'Dark';
  };
  sync(document.documentElement.dataset.theme || 'dark');
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('sps-theme', next); } catch {}
    sync(next);
  });
}

/* 2. Mobile Navigation Drawer */
function initNav() {
  const menuBtn = $('#menu-toggle');
  const nav = $('#site-nav');
  if (!menuBtn || !nav) return;
  menuBtn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* 3. Graceful Image Fallback (Initials Avatar) */
function initImgFallback() {
  window.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.dataset.initials) return;
    const div = document.createElement('div');
    div.className = 'ph photo';
    div.textContent = img.dataset.initials;
    img.replaceWith(div);
  }, true);
}

/* 4. Non-Blocking Scroll Reveal (only below the fold, zero forced reflow) */
function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...document.querySelectorAll('.reveal')];
  if (!items.length || !('IntersectionObserver' in window)) return;

  let initialized = false;
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        if (initialized) entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      } else if (!initialized && entry.boundingClientRect.top > 0) {
        entry.target.classList.add('will-reveal');
      }
    }
    initialized = true;
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.04 });

  items.forEach(el => io.observe(el));
}

/* 5. Lazy Load 3D Molecular Renderer */
function initMol3D() {
  const modPath = document.body.dataset.molModule;
  const widget = document.querySelector('[data-mol-widget]');
  if (!modPath || !widget) return;

  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    import(modPath).then(m => m.mountMolWidgets()).catch(() => {});
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(load, { timeout: 600 });
  } else {
    setTimeout(load, 80);
  }
}

/* 6. Publications Filter, Full 255-Paper Lazy Loader & BibTeX Copy */
function initPublications() {
  document.addEventListener('click', async e => {
    const btn = e.target.closest('.copy-bib');
    if (!btn) return;
    const bib = btn.dataset.bib || '';
    try {
      await navigator.clipboard.writeText(bib);
      showToast('BibTeX copied to clipboard');
    } catch {
      showToast('Unable to copy automatically');
    }
  });

  const root = $('[data-pubs-root]');
  const qInput = $('#pub-q');
  const topicSel = $('#pub-topic');
  const yearSel = $('#pub-year');
  const sortSel = $('#pub-sort');
  const list = $('#pub-list');
  const loadBtn = $('#pub-load-all');
  if (!root || !qInput || !topicSel || !yearSel || !list) return;

  const cnt = $('#pub-cnt');
  const empty = $('#pub-empty');
  let allData = null;
  let loading = false;

  const esc = s => String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  function makeBib(p) {
    const first = (p.t || '').split(/\s+/)[0].replace(/[^a-zA-Z]/g, '') || 'Paper';
    const authors = p.a && p.a.length ? p.a.join(' and ') : 'Singh, Surya Prakash';
    const doi = (p.u || '').replace(/^https?:\/\/doi\.org\//i, '');
    return `@article{Singh${p.y}_${first},\n  author = {${authors}},\n  title = {${p.t}},\n  journal = {${p.v}},\n  year = {${p.y}},\n  doi = {${doi}}\n}`;
  }

  function renderItem(p) {
    const tags = (p.th || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
    const oa = p.oa ? '<span class="tag tag-oa">Open access</span>' : '';
    const cited = p.c > 0 ? `<span class="tag tag-cited">Cited by ${p.c}</span>` : '';
    const aList = (p.a || []).length > 7 ? [...p.a.slice(0, 5), '…', p.a[p.a.length - 1]] : (p.a || []);
    const authorsHtml = aList.length ? `<div class="pub-authors">${aList.map(n => n.includes('Surya Prakash Singh') ? `<strong>${esc(n)}</strong>` : esc(n)).join(', ')}</div>` : '';
    return `<article class="pub" data-year="${p.y}" data-cited="${p.c || 0}">
      <span class="y">${p.y}</span>
      <div class="pub-body">
        <h3>${esc(p.t)}</h3>
        ${authorsHtml}
        <p class="pub-meta"><em>${esc(p.v)}</em><span class="pub-tags">${cited}${oa}${tags}</span></p>
      </div>
      <div class="pub-actions">
        <button type="button" class="pub-btn copy-bib" data-bib="${esc(makeBib(p))}" aria-label="Copy BibTeX citation">BibTeX</button>
        <a class="pub-btn" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>
      </div>
    </article>`;
  }

  async function ensureFullDataset() {
    if (allData) return allData;
    const url = root.dataset.pubsUrl;
    if (!url || loading) return null;
    loading = true;
    if (loadBtn) loadBtn.textContent = 'Loading all papers…';
    try {
      const res = await fetch(url);
      if (res.ok) allData = await res.json();
    } catch {}
    loading = false;
    return allData;
  }

  function matchYear(y, val) {
    if (!val) return true;
    const c3 = Number(root.dataset.cutoff3y || 0);
    const c5 = Number(root.dataset.cutoff5y || 0);
    const c10 = Number(root.dataset.cutoff10y || 0);
    if (val === '3y') return c3 ? y >= c3 : true;
    if (val === '5y') return c5 ? y >= c5 : true;
    if (val === '10y') return c10 ? y >= c10 : true;
    return String(y) === val;
  }

  async function applyFilter(forceFull = false) {
    const q = qInput.value.trim().toLowerCase();
    const topic = topicSel.value;
    const year = yearSel.value;
    const sort = sortSel ? sortSel.value : 'newest';
    const needsFull = forceFull || q || topic || year || sort === 'cited';

    if (needsFull && !allData) {
      await ensureFullDataset();
    }

    if (allData) {
      let filtered = allData.filter(p =>
        (!topic || (p.th || []).includes(topic)) &&
        matchYear(p.y, year) &&
        (!q || (p.t + ' ' + p.v + ' ' + (p.a || []).join(' ')).toLowerCase().includes(q))
      );
      if (sort === 'cited') {
        filtered = [...filtered].sort((a, b) => (b.c || 0) - (a.c || 0) || b.y - a.y);
      } else {
        filtered = [...filtered].sort((a, b) => b.y - a.y);
      }
      list.innerHTML = filtered.map(renderItem).join('');
      if (cnt) cnt.textContent = `Showing ${filtered.length} of ${allData.length} papers`;
      if (empty) empty.hidden = filtered.length > 0;
      if (loadBtn) loadBtn.hidden = true;
      return;
    }

    // Fallback to initial 25 DOM rows if pubs.json not yet loaded
    const rows = [...list.querySelectorAll('.pub')];
    let shown = 0;
    for (const row of rows) {
      const okTopic = !topic || (row.dataset.topics || '').includes(topic);
      const okYear = matchYear(Number(row.dataset.year), year);
      const okQ = !q || (row.dataset.search || '').includes(q);
      const vis = okTopic && okYear && okQ;
      row.hidden = !vis;
      if (vis) shown++;
    }
    if (cnt) cnt.textContent = `Showing ${shown} of ${rows.length} loaded`;
    if (empty) empty.hidden = shown > 0;
  }

  [qInput, topicSel, yearSel, sortSel].filter(Boolean).forEach(el => {
    el.addEventListener('input', () => applyFilter(false));
  });

  if (loadBtn) {
    loadBtn.addEventListener('click', () => applyFilter(true));
  }
}

/* 7. Accessible Gallery Lightbox */
function initLightbox() {
  const lb = $('#lb');
  const img = $('#lb-img');
  const cap = $('#lb-cap');
  if (!lb || !img || !cap) return;

  const figures = [...document.querySelectorAll('.gal figure[data-id]')];
  let idx = -1;

  const resolveLbUrl = id => {
    const s = String(id || '').trim();
    if (!s) return '';
    if (/^[a-z0-9]+_[a-f0-9]+~mv2\.(jpg|jpeg|png|webp|gif)$/i.test(s)) {
      return `https://static.wixstatic.com/media/${s}/v1/fill/w_1400,h_1050,al_c,q_85/${s}`;
    }
    if (s.startsWith('/') || /^https?:\/\//i.test(s)) return s;
    return `/${s.replace(/^\/+/, '')}`;
  };

  const showAt = nextIdx => {
    if (!figures.length) return;
    idx = (nextIdx + figures.length) % figures.length;
    const f = figures[idx];
    img.src = resolveLbUrl(f.dataset.id);
    img.alt = f.dataset.c || '';
    cap.textContent = f.dataset.c || '';
    lb.hidden = false;
  };

  const close = () => {
    lb.hidden = true;
    if (idx >= 0 && figures[idx]) figures[idx].focus();
  };

  document.addEventListener('click', e => {
    const fig = e.target.closest('.gal figure[data-id]');
    if (fig) {
      showAt(figures.indexOf(fig));
      return;
    }
    if (e.target.closest('.lb-prev')) { showAt(idx - 1); return; }
    if (e.target.closest('.lb-next')) { showAt(idx + 1); return; }
    if (e.target.closest('.lb-close') || e.target === lb) close();
  });

  document.addEventListener('keydown', e => {
    const fig = document.activeElement?.closest?.('.gal figure[data-id]');
    if (fig && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      showAt(figures.indexOf(fig));
      return;
    }
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') showAt(idx - 1);
    else if (e.key === 'ArrowRight') showAt(idx + 1);
  });
}

/* 8. Join Enquiry Form */
function initJoinForm() {
  const form = $('#join-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const mail = form.dataset.mail || 'spsingh@iict.res.in';
    const subject = `Enquiry: ${f.get('p')}`;
    const body = `Name: ${f.get('n')}\nEmail: ${f.get('e')}\n\n${f.get('m')}`;
    location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* 9. Interactive Photophysics Pathway Steps (data-driven from content/home.json) */
function initPathway() {
  const btns = [...document.querySelectorAll('[data-pathway-step]')];
  const panel = $('[data-pathway-panel]');
  const dataEl = $('#pathway-data');
  if (!btns.length || !panel || !dataEl) return;

  let steps = [];
  try {
    steps = JSON.parse(dataEl.textContent || '[]');
  } catch {
    return;
  }

  const kickerEl = panel.querySelector('[data-pathway-kicker]');
  const textEl = panel.querySelector('[data-pathway-text]');
  const linkEl = panel.querySelector('[data-pathway-link]');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.pathwayStep);
      const item = steps[idx];
      if (!item) return;
      btns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (kickerEl) kickerEl.textContent = item.detailKicker;
      if (textEl) textEl.textContent = item.detailText;
      if (linkEl) {
        linkEl.href = item.linkHref;
        linkEl.textContent = item.linkLabel;
      }
    });
  });
}

/* 10. Interactive Publications Year Chart */
function initPubChart() {
  const bars = [...document.querySelectorAll('.chart-bar[data-chart-year]')];
  const readout = $('#chart-readout');
  const yearSel = $('#pub-year');
  if (!bars.length) return;

  const updateReadout = bar => {
    if (readout) {
      readout.textContent = `${bar.dataset.chartYear}: ${bar.dataset.chartCount} papers (click to filter)`;
    }
  };

  bars.forEach(bar => {
    bar.addEventListener('mouseenter', () => updateReadout(bar));
    bar.addEventListener('focus', () => updateReadout(bar));
    const selectYear = () => {
      bars.forEach(b => b.classList.toggle('is-selected', b === bar));
      if (yearSel) {
        yearSel.value = bar.dataset.chartYear;
        yearSel.dispatchEvent(new Event('input'));
        yearSel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
    bar.addEventListener('click', selectYear);
    bar.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectYear();
      }
    });
  });
}

/* 11. Modern Group Banner Carousel */
function initCarousels() {
  const carousels = [...document.querySelectorAll('[data-carousel]')];
  if (!carousels.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INTERVAL = 5000;

  carousels.forEach(root => {
    const track = root.querySelector('[data-gc-track]');
    const slides = [...root.querySelectorAll('.gc-slide')];
    const dots = [...root.querySelectorAll('[data-gc-dot]')];
    const prevBtn = root.querySelector('[data-gc-prev]');
    const nextBtn = root.querySelector('[data-gc-next]');
    const capEl = root.querySelector('[data-gc-cap]');
    const countEl = root.querySelector('[data-gc-count]');
    const barEl = root.querySelector('[data-gc-progress]');
    const dataEl = root.querySelector('[data-gc-data]');
    if (!track || slides.length < 2) return;

    let captions = [];
    try { captions = JSON.parse(dataEl?.textContent || '[]'); } catch {}

    let idx = 0;
    let timer = null;
    let paused = false;
    let dragStartX = null;

    const resetBar = () => {
      if (!barEl) return;
      barEl.style.transition = 'none';
      barEl.style.width = '0%';
      if (!reduced && !paused && !document.hidden) {
        void barEl.offsetWidth;
        barEl.style.transition = `width ${INTERVAL}ms linear`;
        barEl.style.width = '100%';
      }
    };

    const go = next => {
      idx = (next + slides.length) % slides.length;
      track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
      slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== idx)));
      dots.forEach((d, i) => {
        const active = i === idx;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-selected', String(active));
      });
      if (capEl && captions[idx]) capEl.textContent = captions[idx];
      if (countEl) countEl.textContent = `${idx + 1} / ${slides.length}`;
      startAuto();
    };

    const stopAuto = () => {
      clearInterval(timer);
      timer = null;
      if (barEl) {
        barEl.style.transition = 'none';
        barEl.style.width = '0%';
      }
    };

    const startAuto = () => {
      stopAuto();
      if (reduced || paused || document.hidden) return;
      resetBar();
      timer = setInterval(() => go(idx + 1), INTERVAL);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => go(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => go(idx + 1));
    dots.forEach(d => d.addEventListener('click', () => go(Number(d.dataset.gcDot))));

    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
    });

    root.addEventListener('mouseenter', () => { paused = true; stopAuto(); });
    root.addEventListener('mouseleave', () => { paused = false; startAuto(); });
    root.addEventListener('focusin', () => { paused = true; stopAuto(); });
    root.addEventListener('focusout', () => { paused = false; startAuto(); });

    const viewport = root.querySelector('.gc-viewport');
    if (viewport) {
      viewport.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        dragStartX = e.clientX;
      });
      viewport.addEventListener('pointerup', e => {
        if (dragStartX === null) return;
        const dx = e.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(dx) > 42) go(dx < 0 ? idx + 1 : idx - 1);
      });
      viewport.addEventListener('pointercancel', () => { dragStartX = null; });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    startAuto();
  });
}

initTheme();
initNav();
initImgFallback();
initReveal();
initMol3D();
initPublications();
initLightbox();
initJoinForm();
initPathway();
initPubChart();
initCarousels();
