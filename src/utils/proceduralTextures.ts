/**
 * Deterministic multi-layer HTML5 Canvas texture engine for:
 * 1) Weathered vintage newspaper pulp stock (base clouding, cellulose fibers,
 *    microscopic grain, sparse irregular foxing spots, ink bleed edge patina,
 *    and soft directional fold creases).
 * 2) Dark walnut desk surface (#21140D base with longitudinal cathedral wood grain,
 *    natural pores, and studio lighting variation).
 */

const paperCache = new Map<number, string>();
let walnutCache: string | null = null;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createValueNoise2D(seed: number, gridSize: number) {
  const rand = mulberry32(seed);
  const grid = new Float32Array(gridSize * gridSize);
  for (let i = 0; i < grid.length; i++) {
    grid[i] = rand();
  }

  return (nx: number, ny: number): number => {
    const x = Math.max(0, Math.min(gridSize - 1.0001, nx * (gridSize - 1)));
    const y = Math.max(0, Math.min(gridSize - 1.0001, ny * (gridSize - 1)));
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const x1 = x0 + 1;
    const y1 = y0 + 1;
    const sx = x - x0;
    const sy = y - y0;
    const u = sx * sx * (3 - 2 * sx);
    const v = sy * sy * (3 - 2 * sy);

    const n00 = grid[y0 * gridSize + x0];
    const n10 = grid[y0 * gridSize + x1];
    const n01 = grid[y1 * gridSize + x0];
    const n11 = grid[y1 * gridSize + x1];

    const ix0 = n00 + u * (n10 - n00);
    const ix1 = n01 + u * (n11 - n01);
    return ix0 + v * (ix1 - ix0);
  };
}

export function getPaperTextureUrl(seed: number): string {
  const cached = paperCache.get(seed);
  if (cached) return cached;
  if (typeof document === 'undefined') return '';

  const width = 640;
  const height = 860;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const rand = mulberry32(seed * 9973);

  // Layer A: Multi-octave warm aged pulp stock + organic clouding + perimeter oxidation
  const coarseNoise = createValueNoise2D(seed + 11, 10);
  const midNoise = createValueNoise2D(seed + 37, 26);
  const microNoise = createValueNoise2D(seed + 73, 72);

  const img = ctx.createImageData(width, height);
  const data = img.data;

  // Base warm ivory (#F3E8CE) shifting softly toward antique cream (#E3CE9E) & edge patina (#CFB47E)
  for (let y = 0; y < height; y++) {
    const ny = y / height;
    const edgeY = Math.pow(Math.abs(ny - 0.5) * 2, 2.4);
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const edgeX = Math.pow(Math.abs(nx - 0.5) * 2, 2.4);
      const edgeFactor = Math.min(1, edgeX * 0.55 + edgeY * 0.55);

      const n1 = coarseNoise(nx, ny);
      const n2 = midNoise(nx, ny);
      const n3 = microNoise(nx, ny);
      const grain = (rand() - 0.5) * 0.045;

      // Combined pulp irregularity (0..1)
      const pulp = n1 * 0.5 + n2 * 0.32 + n3 * 0.18 + grain;

      // Warm ivory base with subtle organic yellowing and edge aging
      const r = Math.round(244 - pulp * 20 - edgeFactor * 22);
      const g = Math.round(233 - pulp * 24 - edgeFactor * 29);
      const b = Math.round(205 - pulp * 32 - edgeFactor * 39);

      const idx = (y * width + x) * 4;
      data[idx] = Math.max(0, Math.min(255, r));
      data[idx + 1] = Math.max(0, Math.min(255, g));
      data[idx + 2] = Math.max(0, Math.min(255, b));
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Layer B: Cellulose fibers (short organic curved paper fibers at dual scales)
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 820; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const len = 3 + rand() * 11;
    const angle = rand() * Math.PI * 2;
    const bend = (rand() - 0.5) * 4;
    const isLight = rand() > 0.58;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(angle) * (len * 0.5) + bend,
      y + Math.sin(angle) * (len * 0.5) - bend,
      x + Math.cos(angle) * len,
      y + Math.sin(angle) * len
    );
    ctx.strokeStyle = isLight
      ? `rgba(255, 250, 236, ${0.06 + rand() * 0.09})`
      : `rgba(116, 84, 46, ${0.03 + rand() * 0.06})`;
    ctx.lineWidth = 0.4 + rand() * 0.55;
    ctx.stroke();
  }
  ctx.restore();

  // Layer C: Sparse irregular foxing spots, edge discoloration & archival ink bleed dust
  ctx.save();
  const foxingClusters = 14 + Math.floor(rand() * 10);
  for (let c = 0; c < foxingClusters; c++) {
    // Bias foxing mildly toward outer quadrants and fold belt
    const biasEdge = rand() > 0.35;
    const cx = biasEdge
      ? (rand() > 0.5 ? rand() * 0.24 : 0.76 + rand() * 0.24) * width
      : rand() * width;
    const cy = rand() * height;
    const spotsInCluster = 2 + Math.floor(rand() * 5);

    for (let s = 0; s < spotsInCluster; s++) {
      const sx = cx + (rand() - 0.5) * 44;
      const sy = cy + (rand() - 0.5) * 44;
      const radius = 1.6 + rand() * 7.5;
      const alpha = 0.03 + rand() * 0.085;
      const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius);
      grad.addColorStop(0, `rgba(138, 92, 46, ${alpha})`);
      grad.addColorStop(0.55, `rgba(158, 112, 60, ${alpha * 0.55})`);
      grad.addColorStop(1, 'rgba(158, 112, 60, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Faint archival patina wash & tiny ink flecks
  for (let k = 0; k < 140; k++) {
    const ix = rand() * width;
    const iy = rand() * height;
    const r = 0.35 + rand() * 0.85;
    ctx.fillStyle = `rgba(42, 30, 18, ${0.035 + rand() * 0.06})`;
    ctx.beginPath();
    ctx.arc(ix, iy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle fine handling scratches (inspired by attached archival parchment)
  for (let sc = 0; sc < 26; sc++) {
    const sx = rand() * width;
    const sy = rand() * height;
    const len = 14 + rand() * 48;
    const ang = (rand() - 0.5) * 1.1;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    ctx.strokeStyle = `rgba(122, 86, 48, ${0.025 + rand() * 0.035})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }
  ctx.restore();

  // Layer D: Directional physical fold creases (paired light highlight + soft crease shadow)
  ctx.save();
  const hFoldY = height * (0.485 + (rand() - 0.5) * 0.03);
  const hGrad = ctx.createLinearGradient(0, hFoldY - 12, 0, hFoldY + 14);
  hGrad.addColorStop(0, 'rgba(42, 30, 18, 0)');
  hGrad.addColorStop(0.38, 'rgba(42, 30, 18, 0.045)');
  hGrad.addColorStop(0.49, 'rgba(255, 250, 236, 0.14)');
  hGrad.addColorStop(0.56, 'rgba(42, 30, 18, 0.07)');
  hGrad.addColorStop(1, 'rgba(42, 30, 18, 0)');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, hFoldY - 12, width, 26);

  // Subtle vertical spine crease
  const vFoldX = width * (0.5 + (rand() - 0.5) * 0.02);
  const vGrad = ctx.createLinearGradient(vFoldX - 9, 0, vFoldX + 10, 0);
  vGrad.addColorStop(0, 'rgba(42, 30, 18, 0)');
  vGrad.addColorStop(0.42, 'rgba(42, 30, 18, 0.032)');
  vGrad.addColorStop(0.5, 'rgba(255, 249, 234, 0.1)');
  vGrad.addColorStop(0.58, 'rgba(42, 30, 18, 0.048)');
  vGrad.addColorStop(1, 'rgba(42, 30, 18, 0)');
  ctx.fillStyle = vGrad;
  ctx.fillRect(vFoldX - 9, 0, 19, height);
  ctx.restore();

  const url = canvas.toDataURL('image/jpeg', 0.9);
  paperCache.set(seed, url);
  return url;
}

let scrollParchmentCache: string | null = null;

/**
 * Vertically seamless weathered parchment texture tailored for one continuous
 * unrolling scroll: periodic Y-axis noise & wrapped fibers/scratches/foxing
 * so zero tile seam appears along any scroll height.
 */
export function getSeamlessScrollParchmentUrl(): string {
  if (scrollParchmentCache) return scrollParchmentCache;
  if (typeof document === 'undefined') return '';

  const width = 720;
  const height = 900;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const rand = mulberry32(4219);

  // Periodic 2D value noise along Y so y=0 and y=height blend invisibly
  const makePeriodicNoise = (seed: number, gx: number, gy: number) => {
    const r = mulberry32(seed);
    const grid = new Float32Array(gx * gy);
    for (let i = 0; i < grid.length; i++) grid[i] = r();
    return (nx: number, ny: number) => {
      const fx = Math.max(0, Math.min(gx - 1.0001, nx * (gx - 1)));
      const fy = ((ny % 1) + 1) % 1 * gy;
      const x0 = Math.floor(fx);
      const x1 = x0 + 1;
      const y0 = Math.floor(fy) % gy;
      const y1 = (y0 + 1) % gy;
      const sx = fx - x0;
      const sy = fy - Math.floor(fy);
      const u = sx * sx * (3 - 2 * sx);
      const v = sy * sy * (3 - 2 * sy);
      const n00 = grid[y0 * gx + x0];
      const n10 = grid[y0 * gx + x1];
      const n01 = grid[y1 * gx + x0];
      const n11 = grid[y1 * gx + x1];
      return n00 + u * (n10 - n00) + v * (n01 + u * (n11 - n01) - (n00 + u * (n10 - n00)));
    };
  };

  const coarse = makePeriodicNoise(701, 10, 12);
  const mid = makePeriodicNoise(733, 24, 28);
  const fine = makePeriodicNoise(773, 64, 72);

  const img = ctx.createImageData(width, height);
  const data = img.data;

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      // Subtle darkening toward left and right scroll edges
      const sideDist = Math.abs(nx - 0.5) * 2;
      const edgePatina = Math.pow(sideDist, 2.2);

      const pulp =
        coarse(nx, ny) * 0.52 +
        mid(nx, ny) * 0.3 +
        fine(nx, ny) * 0.18 +
        (rand() - 0.5) * 0.045;

      // Warm aged parchment matching attached History Project / Scroll references
      const r = Math.round(240 - pulp * 24 - edgePatina * 30);
      const g = Math.round(221 - pulp * 30 - edgePatina * 38);
      const b = Math.round(180 - pulp * 38 - edgePatina * 48);

      const idx = (y * width + x) * 4;
      data[idx] = Math.max(0, Math.min(255, r));
      data[idx + 1] = Math.max(0, Math.min(255, g));
      data[idx + 2] = Math.max(0, Math.min(255, b));
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Wrapped cellulose fibers (drawn at y and y±height when near seam)
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 950; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const len = 3 + rand() * 12;
    const angle = rand() * Math.PI * 2;
    const bend = (rand() - 0.5) * 4.5;
    const isLight = rand() > 0.55;
    const stroke = isLight
      ? `rgba(255, 248, 228, ${0.06 + rand() * 0.09})`
      : `rgba(104, 70, 34, ${0.035 + rand() * 0.06})`;
    const lw = 0.4 + rand() * 0.55;

    for (const yOff of [-height, 0, height]) {
      const yy = y + yOff;
      if (yy < -20 || yy > height + 20) continue;
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.quadraticCurveTo(
        x + Math.cos(angle) * (len * 0.5) + bend,
        yy + Math.sin(angle) * (len * 0.5) - bend,
        x + Math.cos(angle) * len,
        yy + Math.sin(angle) * len
      );
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }

  // Wrapped foxing spots & archival stains
  for (let c = 0; c < 18; c++) {
    const biasSide = rand() > 0.3;
    const cx = biasSide
      ? (rand() > 0.5 ? rand() * 0.22 : 0.78 + rand() * 0.22) * width
      : rand() * width;
    const cy = rand() * height;
    const count = 2 + Math.floor(rand() * 5);

    for (let s = 0; s < count; s++) {
      const sx = cx + (rand() - 0.5) * 46;
      const sy = cy + (rand() - 0.5) * 46;
      const rad = 2 + rand() * 8.5;
      const alpha = 0.035 + rand() * 0.085;
      for (const yOff of [-height, 0, height]) {
        const yPos = sy + yOff;
        if (yPos < -rad || yPos > height + rad) continue;
        const grad = ctx.createRadialGradient(sx, yPos, 0, sx, yPos, rad);
        grad.addColorStop(0, `rgba(128, 80, 34, ${alpha})`);
        grad.addColorStop(0.55, `rgba(150, 102, 50, ${alpha * 0.5})`);
        grad.addColorStop(1, 'rgba(150, 102, 50, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, yPos, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Fine archival scratches & tiny flecks (periodic along Y)
  for (let sc = 0; sc < 38; sc++) {
    const sx = rand() * width;
    const sy = rand() * height;
    const len = 12 + rand() * 52;
    const ang = (rand() - 0.5) * 1.3;
    ctx.strokeStyle = `rgba(112, 74, 34, ${0.03 + rand() * 0.045})`;
    ctx.lineWidth = 0.55;
    for (const yOff of [-height, 0, height]) {
      const yPos = sy + yOff;
      if (yPos < -60 || yPos > height + 60) continue;
      ctx.beginPath();
      ctx.moveTo(sx, yPos);
      ctx.lineTo(sx + Math.cos(ang) * len, yPos + Math.sin(ang) * len);
      ctx.stroke();
    }
  }
  ctx.restore();

  scrollParchmentCache = canvas.toDataURL('image/jpeg', 0.9);
  return scrollParchmentCache;
}

export function getWalnutDeskTextureUrl(): string {
  if (walnutCache) return walnutCache;
  if (typeof document === 'undefined') return '';

  const width = 768;
  const height = 768;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const rand = mulberry32(8421);
  const plankNoise = createValueNoise2D(1901, 14);
  const ringNoise = createValueNoise2D(2903, 32);

  const img = ctx.createImageData(width, height);
  const data = img.data;

  // Base dark walnut #21140D -> rgb(33, 20, 13)
  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      // Longitudinal grain along X with subtle organic cathedral wave along Y
      const wave = plankNoise(nx * 0.45, ny * 0.9) * 8.5;
      const ringCoord = ny * 26 + wave + ringNoise(nx * 0.35, ny * 0.8) * 3.5;
      const ring = Math.sin(ringCoord * Math.PI) * 0.5 + 0.5;
      const streak = ringNoise(nx * 0.95, ny * 0.25);

      // Subtle dark walnut variation (never orange/red)
      const delta = (ring - 0.5) * 11 + (streak - 0.5) * 9 + (rand() - 0.5) * 2.5;
      const r = Math.max(14, Math.min(54, Math.round(33 + delta * 1.15)));
      const g = Math.max(8, Math.min(34, Math.round(20 + delta * 0.72)));
      const b = Math.max(5, Math.min(24, Math.round(13 + delta * 0.48)));

      const idx = (y * width + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Fine horizontal walnut pores
  ctx.save();
  for (let i = 0; i < 950; i++) {
    const px = rand() * width;
    const py = rand() * height;
    const len = 6 + rand() * 28;
    ctx.fillStyle =
      rand() > 0.25
        ? `rgba(10, 5, 3, ${0.14 + rand() * 0.22})`
        : `rgba(74, 48, 31, ${0.08 + rand() * 0.12})`;
    ctx.fillRect(px, py, len, 0.8 + rand() * 0.7);
  }

  // Subtle plank join lines
  const plankRows = [0.24, 0.52, 0.78];
  for (const row of plankRows) {
    const py = Math.round(row * height);
    ctx.fillStyle = 'rgba(8, 4, 2, 0.35)';
    ctx.fillRect(0, py, width, 1.5);
    ctx.fillStyle = 'rgba(82, 54, 34, 0.08)';
    ctx.fillRect(0, py + 1.5, width, 1);
  }
  ctx.restore();

  walnutCache = canvas.toDataURL('image/jpeg', 0.88);
  return walnutCache;
}
