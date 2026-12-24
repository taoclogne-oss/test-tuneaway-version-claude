/* =====================================================================
   EAU DANS LE DISQUE (calcul pur, sans écran : testé) — méthode « FLIP » (particules + grille), celle des effets spéciaux :
   · des milliers de particules portent l'eau ; une grille calcule la pression pour que l'eau ne se comprime jamais ;
   · gravité vers le bas de l'écran (le disque est vu comme tenu devant soi, à moitié rempli) ;
   · la chambre est très fine : ses deux faces tournent et entraînent l'eau par frottement (force ∝ écart de vitesse) ;
     lent = flaque penchée qui ballotte, rapide = l'eau se plaque contre le bord, arrêt = elle retombe et se calme.
   Repère : x à droite, y vers le BAS, rayon du disque = 1. Rotation positive = sens des aiguilles d'une montre.
   ===================================================================== */
export const IN = .352, OUT = .962;
export const WATER = {g: 9.5, drag: 1.5, flip: .96, iter: 26, over: 1.88, comp: .6};
/** finesse de la grille (avec une case de marge) : 58, ou 40 pour un téléphone lent */
export const FINE = 58, LITE = 40;
let M = FINE, H = 0, S = 0, INV = 0, O = 0;
/** écart entre deux particules (pour le dessin) */
export const gap = () => S;

/** part de chaque face de case ouverte à l'eau (bords ronds sans escalier) : fixe, calculée une fois */
let wu = new Float32Array(0), wv = wu, vol = wu;
const THIN = .3;
/** change la finesse : les Water déjà créées ne sont plus valables, il faut les refaire */
export function grid(m: number) {
  M = m; H = 2 / (M - 2); S = H * .5; INV = 1 / H; O = -1 - H; wu = new Float32Array(M * M); wv = new Float32Array(M * M); vol = new Float32Array(M * M);
  const ok = (x: number, y: number) => { const d = Math.hypot(x, y); return d > IN && d < OUT ? 1 : 0; };
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const c = j * M + i, x = O + i * H, y = O + j * H; let a = 0, b = 0, v = 0;
    for (let k = 0; k < 8; k++) { const t = (k + .5) / 8 * H; a += ok(x, y + t); b += ok(x + t, y); for (let l = 0; l < 8; l++) v += ok(x + t, y + (l + .5) / 8 * H); }
    wu[c] = a / 8 < .06 ? 0 : a / 8; wv[c] = b / 8 < .06 ? 0 : b / 8; vol[c] = v / 64;
  }
  /* case presque toute dans la paroi : fermée (sinon l'eau « fuit » à travers le bord) */
  for (let c = M; c < M * M; c++) { if (vol[c] < THIN || vol[c - 1] < THIN) wu[c] = 0; if (vol[c] < THIN || vol[c - M] < THIN) wv[c] = 0; }
}

grid(FINE);

export class Water {
  n = 0; x: Float32Array; y: Float32Array; vx: Float32Array; vy: Float32Array;
  /** 0 = à la surface, 1 = au fond (couleur) ; écume 0..1 */
  deep: Float32Array; foam: Float32Array;
  private u = new Float32Array(M * M); private v = new Float32Array(M * M); private pu = new Float32Array(M * M); private pv = new Float32Array(M * M);
  private mu = new Float32Array(M * M); private mv = new Float32Array(M * M); private den = new Float32Array(M * M); private dist = new Float32Array(M * M);
  private fluid = new Uint8Array(M * M); private cells = new Int32Array(M * M); private rest = 0;
  private bias = new Float32Array(M * M); private inv = new Float32Array(M * M);
  private todo: number[][] = [];
  private hs: Int32Array; private hp: Int32Array;

  /** tilt : surface penchée au départ (elle se remet à plat en ballottant) */
  constructor(level = .02, tilt = 0) {
    const X: number[] = [], Y: number[] = []; let row = 0;
    for (let y = -OUT; y < OUT; y += S * .97, row++) for (let x = -OUT + (row % 2) * S * .5; x < OUT; x += S) {
      const d = Math.hypot(x, y); if (d > IN + S * .5 && d < OUT - S * .5 && y > level + tilt * x) { X.push(x); Y.push(y); }
    }
    this.n = X.length; this.x = Float32Array.from(X); this.y = Float32Array.from(Y); this.vx = new Float32Array(this.n); this.vy = new Float32Array(this.n);
    this.deep = new Float32Array(this.n).fill(.6); this.foam = new Float32Array(this.n);
    this.hs = new Int32Array(M * M * 4 + 1); this.hp = new Int32Array(this.n);
  }

  step(dt: number, w: number) {
    const {n, x, y, vx, vy} = this, k = 1 - Math.exp(-WATER.drag * dt), g = WATER.g * dt;
    for (let i = 0; i < n; i++) { x[i] += vx[i] * dt; y[i] += vy[i] * dt; }        // on avance d'abord avec une vitesse déjà équilibrée : l'eau au repos ne tremble pas
    this.apart();
    for (let i = 0; i < n; i++) {
      vx[i] += (-w * y[i] - vx[i]) * k; vy[i] += g + (w * x[i] - vy[i]) * k;
      const s = Math.hypot(vx[i], vy[i]); if (s > 7) { vx[i] *= 7 / s; vy[i] *= 7 / s; }
    }
    /* poussées du doigt : avec les forces, donc équilibrées par la pression (sinon elles creusent des trous d'air) */
    for (const [px, py, dx, dy, r] of this.todo) for (let i = 0; i < n; i++) { const d = Math.hypot(x[i] - px, y[i] - py); if (d < r) { const f = 1 - d / r; vx[i] += dx * f; vy[i] += dy * f; } }
    this.todo.length = 0;
    this.bounds(); this.toGrid(); this.pressure(); this.toParts(dt);
  }

  /** les particules ne s'empilent pas (tri par petites cases) */
  private apart() {
    const {n, x, y, hs, hp} = this, Q = M * 2, inv = 1 / S, min = S * .92, m2 = min * min;
    const cell = (i: number) => Math.max(0, Math.min(Q - 1, ((y[i] - O) * inv) | 0)) * Q + Math.max(0, Math.min(Q - 1, ((x[i] - O) * inv) | 0));
    hs.fill(0); for (let i = 0; i < n; i++) hs[cell(i)]++;
    let a = 0; for (let c = 0; c < Q * Q; c++) { a += hs[c]; hs[c] = a; } hs[Q * Q] = a;
    for (let i = 0; i < n; i++) hp[--hs[cell(i)]] = i;
    /* chaque paire une seule fois : la case, puis ses 4 voisines « devant » */
    for (let c = Q + 1; c < Q * Q - Q - 1; c++) {
      const from = hs[c], to = hs[c + 1]; if (from === to) continue;
      for (let e = from; e < to; e++) {
        const i = hp[e];
        for (let z = 0; z < 2; z++) {
          const a0 = z ? hs[c + Q - 1] : e + 1, a1 = z ? hs[c + Q + 2] : hs[c + 2];      // même rangée, puis rangée suivante (cases voisines à la suite)
          for (let r = a0; r < a1; r++) {
            const j = hp[r], dx = x[j] - x[i], dy = y[j] - y[i], d2 = dx * dx + dy * dy; if (d2 > m2 || d2 === 0) continue;
            const d = Math.sqrt(d2), f = .5 * (min - d) / d; x[i] -= dx * f; y[i] -= dy * f; x[j] += dx * f; y[j] += dy * f;
          }
        }
      }
    }
  }
  /** paroi du bord et du macaron : l'eau glisse le long */
  private bounds() {
    const {n, x, y, vx, vy} = this, lo = IN + S * .4, hi = OUT - S * .4;
    for (let i = 0; i < n; i++) {
      const d = Math.hypot(x[i], y[i]) || 1e-6; if (d >= lo && d <= hi) continue;
      const nx = x[i] / d, ny = y[i] / d, t = d < lo ? lo : hi, vn = vx[i] * nx + vy[i] * ny; x[i] = nx * t; y[i] = ny * t;
      if ((d < lo && vn < 0) || (d > hi && vn > 0)) { vx[i] -= vn * nx; vy[i] -= vn * ny; }
    }
  }
  private toGrid() {
    const {n, x, y, vx, vy, u, v, mu, mv, den, fluid, cells} = this;
    u.fill(0); v.fill(0); mu.fill(0); mv.fill(0); den.fill(0); fluid.fill(0);
    for (let i = 0; i < n; i++) {
      const X = (x[i] - O) * INV, Y = (y[i] - O) * INV; fluid[(Y | 0) * M + (X | 0)] = 1;
      let a = X | 0, b = (Y - .5) | 0, s = X - a, t = Y - .5 - b, c = b * M + a, k0 = (1 - s) * (1 - t), k1 = s * (1 - t), k2 = (1 - s) * t, k3 = s * t, q = vx[i];
      u[c] += q * k0; u[c + 1] += q * k1; u[c + M] += q * k2; u[c + M + 1] += q * k3; mu[c] += k0; mu[c + 1] += k1; mu[c + M] += k2; mu[c + M + 1] += k3;
      a = (X - .5) | 0; b = Y | 0; s = X - .5 - a; t = Y - b; c = b * M + a; k0 = (1 - s) * (1 - t); k1 = s * (1 - t); k2 = (1 - s) * t; k3 = s * t; q = vy[i];
      v[c] += q * k0; v[c + 1] += q * k1; v[c + M] += q * k2; v[c + M + 1] += q * k3; mv[c] += k0; mv[c + 1] += k1; mv[c + M] += k2; mv[c + M + 1] += k3;
      b = (Y - .5) | 0; t = Y - .5 - b; c = b * M + a; den[c] += (1 - s) * (1 - t); den[c + 1] += s * (1 - t); den[c + M] += (1 - s) * t; den[c + M + 1] += s * t;
    }
    /* case du bord coupée par la paroi, sans particule mais entourée d'eau : c'est de l'eau aussi */
    for (let c = M; c < M * M - M; c++) if (!fluid[c] && vol[c] >= THIN && vol[c] < .8) { const o = +(wu[c] > 0) + +(wu[c + 1] > 0) + +(wv[c] > 0) + +(wv[c + M] > 0), f = +(wu[c] > 0 && fluid[c - 1] === 1) + +(wu[c + 1] > 0 && fluid[c + 1] === 1) + +(wv[c] > 0 && fluid[c - M] === 1) + +(wv[c + M] > 0 && fluid[c + M] === 1); if (o && f >= o - (o > 2 ? 1 : 0)) fluid[c] = 2; }
    let m = 0;
    for (let c = 0; c < M * M; c++) { if (mu[c] > 0) u[c] /= mu[c]; if (mv[c] > 0) v[c] /= mv[c]; if (fluid[c]) cells[m++] = c; }
    cells[m] = -1; this.pu.set(u); this.pv.set(v);
    if (!this.rest) { let s = 0, q = 0; for (let e = 0; e < m; e++) { const c = cells[e]; if (vol[c] === 1 && fluid[c - 1] && fluid[c + 1] && fluid[c - M] && fluid[c + M]) { s += den[c]; q++; } } this.rest = s / (q || 1); }
  }
  /** pression : l'eau ne se comprime pas, et ne traverse pas les parois */
  private pressure() {
    const {u, v, den, cells, fluid, bias, inv} = this; let m = 0;
    for (let c = 0; c < M * M; c++) { if (!wu[c]) u[c] = 0; if (!wv[c]) v[c] = 0; }
    for (let e = 0; cells[e] >= 0; e++) {
      const c = cells[e], s = wu[c] + wu[c + 1] + wv[c] + wv[c + M]; if (s <= .1) continue;
      const over = vol[c] > .4 ? Math.max(0, den[c] / vol[c] - this.rest) : 0;                                     // trop serré : ça se redéploie, le volume se garde
      cells[m] = c; bias[m] = over / this.rest * s * .06 * WATER.comp; inv[m++] = -WATER.over / s;
    }
    for (let it = 0; it < WATER.iter; it++) for (let e = 0; e < m; e++) {
      const c = cells[e], a = wu[c], b = wu[c + 1], p = wv[c], q = wv[c + M], f = (u[c + 1] * b - u[c] * a + v[c + M] * q - v[c] * p - bias[e]) * inv[e];
      if (a) u[c] -= f; if (b) u[c + 1] += f; if (p) v[c] -= f; if (q) v[c + M] += f;
    }
    /* distance à l'air (en cases) : sert à la couleur, claire en surface, profonde au fond */
    const D = this.dist; for (let c = 0; c < M * M; c++) D[c] = !fluid[c] && vol[c] > .5 ? 0 : 30;
    for (let c = M + 1; c < M * M; c++) D[c] = Math.min(D[c], D[c - 1] + 1, D[c - M] + 1, D[c - M - 1] + 1.4, D[c - M + 1] + 1.4);
    for (let c = M * M - M - 2; c >= 0; c--) D[c] = Math.min(D[c], D[c + 1] + 1, D[c + M] + 1, D[c + M + 1] + 1.4, D[c + M - 1] + 1.4);
  }
  private toParts(dt: number) {
    const {n, x, y, vx, vy, u, v, pu, pv, mu, mv, dist, deep, foam} = this, F = WATER.flip;
    const get = (g: Float32Array, old: Float32Array, m: Float32Array, w: Float32Array, c: number, k0: number, k1: number, k2: number, k3: number, val: number) => {
      if (!m[c] || !w[c]) k0 = 0; if (!m[c + 1] || !w[c + 1]) k1 = 0; if (!m[c + M] || !w[c + M]) k2 = 0; if (!m[c + M + 1] || !w[c + M + 1]) k3 = 0;
      const s = k0 + k1 + k2 + k3; if (s < 1e-5) return val;
      const now = (g[c] * k0 + g[c + 1] * k1 + g[c + M] * k2 + g[c + M + 1] * k3) / s, was = (old[c] * k0 + old[c + 1] * k1 + old[c + M] * k2 + old[c + M + 1] * k3) / s;
      return now + F * (val - was);
    };
    for (let i = 0; i < n; i++) {
      const X = (x[i] - O) * INV, Y = (y[i] - O) * INV;
      let a = X | 0, b = (Y - .5) | 0, s = X - a, t = Y - .5 - b; vx[i] = get(u, pu, mu, wu, b * M + a, (1 - s) * (1 - t), s * (1 - t), (1 - s) * t, s * t, vx[i]);
      a = (X - .5) | 0; b = Y | 0; s = X - .5 - a; t = Y - b; vy[i] = get(v, pv, mv, wv, b * M + a, (1 - s) * (1 - t), s * (1 - t), (1 - s) * t, s * t, vy[i]);
      b = (Y - .5) | 0; t = Y - .5 - b; const c = b * M + a, d = Math.min(1, (dist[c] * (1 - s) * (1 - t) + dist[c + 1] * s * (1 - t) + dist[c + M] * (1 - s) * t + dist[c + M + 1] * s * t) * H / .32);
      deep[i] += (d - deep[i]) * Math.min(1, dt * 7);
      const sp = Math.hypot(vx[i], vy[i]); foam[i] = Math.max(0, Math.min(1, foam[i] + (d < .22 && sp > 2.4 ? (sp - 2.4) * dt * 3 : -dt * 1.1)));
    }
  }
  /** pousse l'eau autour d'un point (doigt) */
  push(px: number, py: number, dx: number, dy: number, r = .3) {
    if (this.todo.length < 8) this.todo.push([px, py, dx, dy, r]);
  }
  /** agitation moyenne (0 = eau calme) */
  energy() { let e = 0; for (let i = 0; i < this.n; i++) e += this.vx[i] ** 2 + this.vy[i] ** 2; return Math.sqrt(e / this.n); }
}
