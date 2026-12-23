import { MOLECULES } from '../data/molecules.mjs';

const ATOM_STYLE = {
  C: { color: '#7b89bd', lightColor: '#48527a', r: 0.36, showLabel: false },
  N: { color: '#3b82f6', lightColor: '#2563eb', r: 0.42, showLabel: true },
  O: { color: '#fb567c', lightColor: '#e11d48', r: 0.42, showLabel: true },
  B: { color: '#14f1c9', lightColor: '#008b74', r: 0.48, showLabel: true },
  F: { color: '#34d399', lightColor: '#059669', r: 0.37, showLabel: true },
  S: { color: '#fbbf24', lightColor: '#d97706', r: 0.50, showLabel: true },
  Pb: { color: '#94a3b8', lightColor: '#475569', r: 0.62, showLabel: true },
  Br: { color: '#f97316', lightColor: '#c2410c', r: 0.48, showLabel: true },
  Cs: { color: '#c084fc', lightColor: '#7e22ce', r: 0.65, showLabel: true }
};

function multiplyMat(a, b) {
  const out = new Float64Array(9);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      out[r * 3 + c] =
        a[r * 3 + 0] * b[0 * 3 + c] +
        a[r * 3 + 1] * b[1 * 3 + c] +
        a[r * 3 + 2] * b[2 * 3 + c];
    }
  }
  return out;
}

function rotAxis(ux, uy, uz, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return new Float64Array([
    t * ux * ux + c, t * ux * uy - s * uz, t * ux * uz + s * uy,
    t * ux * uy + s * uz, t * uy * uy + c, t * uy * ux - s * ux,
    t * ux * uz - s * uy, t * uy * uz + s * ux, t * uz * uz + c
  ]);
}

function rotXY(dx, dy) {
  const ry = rotAxis(0, 1, 0, dx);
  const rx = rotAxis(1, 0, 0, dy);
  return multiplyMat(rx, ry);
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function hexToRgba(hex, alpha) {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export function mountMolWidgets() {
  const widgets = document.querySelectorAll('[data-mol-widget]');
  if (!widgets.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  widgets.forEach(w => initWidget(w, reducedMotion));
}

function initWidget(widget, reducedMotion) {
  const canvas = widget.querySelector('[data-mol3d]');
  const viewport = widget.querySelector('.mol-viewport');
  const tooltip = widget.querySelector('[data-mol-tooltip]');
  const badgeEl = widget.querySelector('[data-mol-badge]');
  const nameEl = widget.querySelector('[data-mol-name]');
  const formulaEl = widget.querySelector('[data-mol-formula]');
  const orbitBtn = widget.querySelector('[data-mol-orbit]');
  const spinBtn = widget.querySelector('[data-mol-spin]');
  const resetBtn = widget.querySelector('[data-mol-reset]');
  const tabs = widget.querySelectorAll('[data-mol-pick]');

  if (!canvas || !viewport) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let mol = MOLECULES[canvas.dataset.mol3d] || MOLECULES.bodipy;
  let rot = rotXY(0.35, -0.25);
  let vx = 0;
  let vy = 0;
  let zoom = 1;
  let showOrbitals = true;
  let autoSpin = !reducedMotion;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let hoverIdx = -1;
  let pointerX = -9999;
  let pointerY = -9999;
  let width = 420;
  let height = 290;
  let dpr = 1;
  let rafId = 0;
  let inView = true;
  let dirty = true;
  let projected = [];

  if (spinBtn && reducedMotion) {
    spinBtn.classList.remove('is-on');
    spinBtn.setAttribute('aria-pressed', 'false');
  }

  function computeScale() {
    let maxR = 1;
    for (const [, x, y, z] of mol.atoms) {
      const r = Math.hypot(x, y, z);
      if (r > maxR) maxR = r;
    }
    return (Math.min(width, height) * 0.36 * zoom) / maxR;
  }

  function resize() {
    const rect = viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    dirty = true;
  }

  function setMolecule(id) {
    if (!MOLECULES[id]) return;
    mol = MOLECULES[id];
    hoverIdx = -1;
    if (tooltip) tooltip.hidden = true;
    rot = rotXY(0.35, -0.22);
    zoom = 1;
    vx = 0;
    vy = 0;
    if (badgeEl) badgeEl.textContent = mol.badge;
    if (nameEl) nameEl.textContent = mol.name;
    if (formulaEl) formulaEl.innerHTML = `${mol.subtitle} · <code>${mol.formula}</code>`;
    tabs.forEach(t => {
      const active = t.dataset.molPick === id;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    dirty = true;
  }

  function draw() {
    const isLight = document.documentElement.dataset.theme === 'light';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const scale = computeScale();
    const camZ = 18;

    // Transform all atoms
    const pts = mol.atoms.map(([el, x, y, z, label], idx) => {
      const rx = rot[0] * x + rot[1] * y + rot[2] * z;
      const ry = rot[3] * x + rot[4] * y + rot[5] * z;
      const rz = rot[6] * x + rot[7] * y + rot[8] * z;
      const persp = camZ / (camZ - rz * 0.55);
      return {
        idx,
        el,
        label: label || el,
        sx: cx + rx * scale * persp,
        sy: cy + ry * scale * persp,
        z: rz,
        persp
      };
    });
    projected = pts;

    // π-Orbital electron cloud behind/through conjugated rings
    if (showOrbitals && mol.rings && mol.rings.length) {
      for (let rIdx = 0; rIdx < mol.rings.length; rIdx++) {
        const ring = mol.rings[rIdx];
        let mx = 0;
        let my = 0;
        let mz = 0;
        for (const ai of ring) {
          mx += pts[ai].sx;
          my += pts[ai].sy;
          mz += pts[ai].z;
        }
        mx /= ring.length;
        my /= ring.length;
        mz /= ring.length;
        const rad = scale * 1.45 * (camZ / (camZ - mz * 0.55));
        const g = ctx.createRadialGradient(mx, my, 2, mx, my, rad);
        const c1 = rIdx % 2 === 0 ? '#14f1c9' : '#7c8cff';
        g.addColorStop(0, hexToRgba(c1, isLight ? 0.16 : 0.22));
        g.addColorStop(0.6, hexToRgba('#7c8cff', isLight ? 0.06 : 0.09));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Build depth-sorted draw queue (bonds + atoms)
    const queue = [];
    for (const [a, b, order] of mol.bonds) {
      const pa = pts[a];
      const pb = pts[b];
      queue.push({ type: 'bond', z: (pa.z + pb.z) * 0.5, pa, pb, order });
    }
    for (const p of pts) {
      queue.push({ type: 'atom', z: p.z + 0.05, p });
    }
    queue.sort((u, v) => u.z - v.z);

    // Hit-test frontmost atom under cursor
    let nextHover = -1;
    let bestZ = -Infinity;
    for (const p of pts) {
      const st = ATOM_STYLE[p.el] || ATOM_STYLE.C;
      const rad = st.r * scale * 0.52 * p.persp;
      if (Math.hypot(pointerX - p.sx, pointerY - p.sy) <= Math.max(rad + 5, 11) && p.z > bestZ) {
        bestZ = p.z;
        nextHover = p.idx;
      }
    }
    if (nextHover !== hoverIdx) {
      hoverIdx = nextHover;
      if (tooltip) {
        if (hoverIdx >= 0) {
          const hp = pts[hoverIdx];
          tooltip.textContent = `${hp.el} · ${hp.label}`;
          tooltip.hidden = false;
        } else {
          tooltip.hidden = true;
        }
      }
    }

    const bondBase = isLight ? '#47507a' : '#8a95cc';
    const piStroke = isLight ? '#008b74' : '#14f1c9';

    for (const item of queue) {
      if (item.type === 'bond') {
        const { pa, pb, order } = item;
        const depthFade = clamp(0.45 + (item.z + 5) * 0.06, 0.35, 0.96);
        const dx = pb.sx - pa.sx;
        const dy = pb.sy - pa.sy;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        ctx.save();
        ctx.lineCap = 'round';
        if (order <= 0.5) {
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = hexToRgba(bondBase, order * 0.65);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.stroke();
        } else if (order === 2) {
          const off = 2.6;
          ctx.strokeStyle = hexToRgba(bondBase, depthFade);
          ctx.lineWidth = 2.3;
          for (const s of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(pa.sx + nx * off * s, pa.sy + ny * off * s);
            ctx.lineTo(pb.sx + nx * off * s, pb.sy + ny * off * s);
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = hexToRgba(bondBase, depthFade);
          ctx.lineWidth = 2.8 * ((pa.persp + pb.persp) * 0.5);
          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.stroke();
          if (order === 1.5) {
            const off = 3.2;
            ctx.setLineDash([3, 3]);
            ctx.strokeStyle = hexToRgba(piStroke, depthFade * 0.85);
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(pa.sx + nx * off, pa.sy + ny * off);
            ctx.lineTo(pb.sx + nx * off, pb.sy + ny * off);
            ctx.stroke();
          }
        }
        ctx.restore();
      } else {
        const p = item.p;
        const st = ATOM_STYLE[p.el] || ATOM_STYLE.C;
        const r = clamp(st.r * scale * 0.52 * p.persp, 5, 28);
        const col = isLight ? st.lightColor : st.color;

        // Specular Phong-like gradient sphere
        const grad = ctx.createRadialGradient(
          p.sx - r * 0.34,
          p.sy - r * 0.34,
          r * 0.1,
          p.sx,
          p.sy,
          r
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.32, col);
        grad.addColorStop(1, isLight ? '#181c38' : '#090d22');

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        if (p.idx === hoverIdx) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = isLight ? '#008b74' : '#14f1c9';
          ctx.stroke();
        }

        if (st.showLabel && r >= 8.5) {
          ctx.fillStyle = '#ffffff';
          ctx.font = `600 ${Math.round(r * 0.92)}px "IBM Plex Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.el, p.sx, p.sy + 0.5);
        }
      }
    }

    if (!canvas.classList.contains('is-ready')) {
      canvas.classList.add('is-ready');
      viewport.classList.add('has-3d');
    }
  }

  function frame() {
    rafId = 0;
    if (!inView || document.hidden) return;

    if (!dragging) {
      if (Math.abs(vx) > 0.0002 || Math.abs(vy) > 0.0002) {
        rot = multiplyMat(rotXY(vx, vy), rot);
        vx *= 0.93;
        vy *= 0.93;
        dirty = true;
      } else if (autoSpin) {
        rot = multiplyMat(rotXY(0.0048, 0.0014), rot);
        dirty = true;
      }
    }

    if (dirty) {
      draw();
      dirty = false;
    }

    if (autoSpin || dragging || Math.abs(vx) > 0.0002 || Math.abs(vy) > 0.0002) {
      rafId = requestAnimationFrame(frame);
    }
  }

  function wake() {
    if (!rafId && inView && !document.hidden) {
      rafId = requestAnimationFrame(frame);
    }
  }

  // Pointer interactions
  canvas.addEventListener('pointerdown', e => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    vx = 0;
    vy = 0;
    canvas.setPointerCapture(e.pointerId);
    wake();
  });

  canvas.addEventListener('pointermove', e => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
    if (dragging) {
      const dx = (e.clientX - lastX) * 0.008;
      const dy = (e.clientY - lastY) * 0.008;
      lastX = e.clientX;
      lastY = e.clientY;
      vx = dx;
      vy = dy;
      rot = multiplyMat(rotXY(dx, dy), rot);
      dirty = true;
    } else {
      dirty = true;
    }
    wake();
  });

  const endDrag = () => {
    dragging = false;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => {
    pointerX = -9999;
    pointerY = -9999;
    if (hoverIdx !== -1) {
      hoverIdx = -1;
      if (tooltip) tooltip.hidden = true;
      dirty = true;
      wake();
    }
  });

  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    zoom = clamp(zoom * (e.deltaY > 0 ? 0.93 : 1.07), 0.65, 1.85);
    dirty = true;
    wake();
  }, { passive: false });

  // Controls
  if (orbitBtn) {
    orbitBtn.addEventListener('click', () => {
      showOrbitals = !showOrbitals;
      orbitBtn.classList.toggle('is-on', showOrbitals);
      orbitBtn.setAttribute('aria-pressed', String(showOrbitals));
      dirty = true;
      wake();
    });
  }

  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      autoSpin = !autoSpin;
      spinBtn.classList.toggle('is-on', autoSpin);
      spinBtn.setAttribute('aria-pressed', String(autoSpin));
      dirty = true;
      wake();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      rot = rotXY(0.35, -0.22);
      zoom = 1;
      vx = 0;
      vy = 0;
      dirty = true;
      wake();
    });
  }

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      setMolecule(btn.dataset.molPick);
      wake();
    });
  });

  const ro = new ResizeObserver(() => {
    resize();
    wake();
  });
  ro.observe(viewport);

  const io = new IntersectionObserver(entries => {
    inView = entries[0]?.isIntersecting ?? true;
    if (inView) wake();
  }, { threshold: 0.05 });
  io.observe(viewport);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && inView) wake();
  });

  // Redraw when theme flips
  const mo = new MutationObserver(() => {
    dirty = true;
    wake();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  resize();
  draw();
  wake();
}
