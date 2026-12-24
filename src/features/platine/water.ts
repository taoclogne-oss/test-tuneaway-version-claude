/* =====================================================================
   LIQUIDE D'UN DISQUE POSÉ À PLAT (calcul pur, sans écran : testé)
   Une chambre très fine, presque pleine de liquide, avec des poches d'air. Vue de dessus : la gravité appuie le liquide
   sur le disque, elle ne le tire donc vers aucun bord. Ce qui le fait bouger :
   · l'inertie : au départ le liquide reste sur place et le disque glisse dessous ; à l'arrêt il continue sur sa lancée ;
   · le frottement des deux faces, qui finit par l'entraîner avec le disque (à l'arrêt, il est faible : le liquide met
     plusieurs secondes à se calmer) ;
   · la force centrifuge (∝ vitesse²) : le liquide va vers le bord, l'air vers le centre — plus fort en 45 qu'en 33 ;
   · une platine jamais parfaitement de niveau : un léger va-et-vient à chaque tour ;
   · une chambre jamais parfaitement régulière : l'air préfère les endroits un peu plus épais, il reste donc dispersé en
     plusieurs poches ; ces endroits glissent lentement quand le disque tourne (∝ vitesse), les poches voyagent, fusionnent, se séparent ;
   · la tension de surface, qui arrondit les poches d'air, les fait fusionner ou se couper.
   Méthode : grille de vitesses incompressible + « part de liquide » par case (1 = liquide, 0 = air), au volume conservé.
   Repère : celui du DISQUE (l'image tourne avec lui). x à droite, y vers le bas, rayon du disque = 1.
   ===================================================================== */
export const IN = .325, OUT = .9;
export const FINE = 80, LITE = 60;
export const FLAT = {drag: 2.4, airDrag: 7, coast: .85, airCoast: 2.4, spin: .025, tilt: .9, sigma: .008, iter: 18, over: 1.75, sharp: .2, wells: .9, slide: .05};
const TAU = Math.PI * 2;
export interface Bubble { x: number; y: number; r: number; to: number }

export class Water {
  readonly N: number; readonly c: Float32Array; bubbles: Bubble[] = [];
  private dx: number; private u: Float32Array; private v: Float32Array; private u2: Float32Array; private v2: Float32Array;
  private wu: Float32Array; private wv: Float32Array; private vol: Float32Array; private s: Float32Array; private c2: Float32Array;
  private nx: Float32Array; private ny: Float32Array; private k: Float32Array; private inv: Float32Array; private cells: Int32Array;
  private air = 0; private w = 0; private shed = 0; private rnd: () => number; private todo: number[][] = [];
  private px: Float32Array; private py: Float32Array; private fx: Float32Array; private fy: Float32Array; private wells: number[][] = []; private slid = 0; private old = 1;

  constructor(N = FINE, rnd: () => number = Math.random, from?: Water) {
    this.N = N; this.rnd = rnd; const n = N * N, f = () => new Float32Array(n), dx = this.dx = 2 / N;
    this.c = f().fill(1); this.u = f(); this.v = f(); this.u2 = f(); this.v2 = f(); this.wu = f(); this.wv = f(); this.vol = f(); this.s = f().fill(1); this.c2 = f().fill(1);
    this.nx = f(); this.ny = f(); this.k = f(); this.inv = f(); this.px = f(); this.py = f(); this.fx = f(); this.fy = f();
    for (let e = 0; e < n; e++) { this.px[e] = -1 + (e % N + .5) * dx; this.py[e] = -1 + (((e / N) | 0) + .5) * dx; }
    /* part ouverte de chaque case et de chaque face : bords ronds sans escalier */
    const ok = (x: number, y: number) => { const d = Math.hypot(x, y); return d > IN && d < OUT ? 1 : 0; }, L: number[] = [];
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
      const e = j * N + i, x = -1 + i * dx, y = -1 + j * dx; let a = 0, b = 0, q = 0;
      for (let m = 0; m < 6; m++) { const t = (m + .5) / 6 * dx; a += ok(x, y + t); b += ok(x + t, y); for (let l = 0; l < 6; l++) q += ok(x + t, y + (l + .5) / 6 * dx); }
      this.wu[e] = a / 6; this.wv[e] = b / 6; this.vol[e] = q / 36;
    }
    const V = this.vol, T = .3;
    for (let e = N; e < n; e++) { if (V[e] < T || V[e - 1] < T) this.wu[e] = 0; if (V[e] < T || V[e - N] < T) this.wv[e] = 0; }
    for (let e = N; e < n - N; e++) { const t = this.wu[e] + this.wu[e + 1] + this.wv[e] + this.wv[e + N]; if (V[e] >= T && t > .1) { L.push(e); this.inv[e] = FLAT.over / t; } }
    this.cells = Int32Array.from(L);
    if (from) { this.copy(from); return; }
    for (let i = 0; i < 7; i++) { const a = (i + rnd() * .5) * TAU / 7; this.wells.push([a, i % 2 ? .53 + rnd() * .05 : .67 + rnd() * .06, .1 + rnd() * .08, rnd() * TAU]); }
    /* poches de départ : chaque disque a les siennes (tournées au hasard, tailles un peu différentes) */
    const turn = rnd() * 6.283, P = [[-.47, .34, .33, .2, .7], [.1, .63, .34, .17, -.25], [.5, .4, .2, .15, -.7], [-.5, -.33, .22, .15, -.5], [.05, -.58, .12, .08, .1], [.58, -.16, .06, .13, .1]]
      .map(([x, y, a, b, r]) => { const z = .85 + rnd() * .3; return [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn), a * z, b * z, r + turn]; });
    for (const e of L) {
      const x = this.px[e], y = this.py[e]; let m = 0;
      for (const [px, py, a, b, r] of P) { const X = x - px, Y = y - py, p = (X * Math.cos(r) + Y * Math.sin(r)) / a, q = (Y * Math.cos(r) - X * Math.sin(r)) / b; m += Math.exp(-1.4 * (p * p + q * q)); }
      m += .07 * Math.sin(x * 11 + turn) * Math.sin(y * 9 - turn);
      this.c[e] = 1 - 1 / (1 + Math.exp(-(m - .32) * 22));
    }
    for (const e of L) this.air += (1 - this.c[e]) * V[e];
    for (let i = 0; i < 40 && this.bubbles.length < 15; i++) { const a = rnd() * 6.283, d = IN + .05 + rnd() * (OUT - IN - .1); this.add(Math.cos(a) * d, Math.sin(a) * d, .01 + rnd() * rnd() * .032); }
  }
  /** reprend l'état d'une grille plus fine */
  private copy(o: Water) {
    for (const e of this.cells) { const x = this.px[e], y = this.py[e]; this.c[e] = o.at(x, y); this.u[e] = o.vel(o.u, o.wu, x - this.dx / 2, y, 0, .5); this.v[e] = o.vel(o.v, o.wv, x, y - this.dx / 2, .5, 0); this.air += (1 - this.c[e]) * this.vol[e]; }
    this.bubbles = o.bubbles; this.w = o.w; this.wells = o.wells; this.slid = o.slid;
  }
  /** part de liquide en un point */
  at(x: number, y: number) {
    const N = this.N, X = Math.max(0, Math.min(N - 1.001, (x + 1) / this.dx - .5)), Y = Math.max(0, Math.min(N - 1.001, (y + 1) / this.dx - .5)), i = X | 0, j = Y | 0, s = X - i, t = Y - j, e = j * N + i, c = this.c;
    return (c[e] * (1 - s) + c[e + 1] * s) * (1 - t) + (c[e + N] * (1 - s) + c[e + N + 1] * s) * t;
  }
  /** vitesse en un point, sans compter les faces fermées (le liquide glisse le long des parois) */
  private vel(g: Float32Array, w: Float32Array, x: number, y: number, ox: number, oy: number) {
    const N = this.N, X = Math.max(0, Math.min(N - 1.001, (x + 1) / this.dx - ox)), Y = Math.max(0, Math.min(N - 1.001, (y + 1) / this.dx - oy)), i = X | 0, j = Y | 0, s = X - i, t = Y - j, e = j * N + i;
    const a = w[e] ? (1 - s) * (1 - t) : 0, b = w[e + 1] ? s * (1 - t) : 0, c = w[e + N] ? (1 - s) * t : 0, d = w[e + N + 1] ? s * t : 0, m = a + b + c + d;
    return m > 1e-4 ? (g[e] * a + g[e + 1] * b + g[e + N] * c + g[e + N + 1] * d) / m : 0;
  }
  private add(x: number, y: number, r: number) {
    const d = Math.hypot(x, y); if (d < IN + r + .02 || d > OUT - r - .015 || this.at(x, y) < .9) return;
    for (let k = 0; k < 6; k++) if (this.at(x + Math.cos(k) * r * 1.6, y + Math.sin(k) * r * 1.6) < .7) return;
    if (this.bubbles.every(b => Math.hypot(b.x - x, b.y - y) > b.r + r + .015)) this.bubbles.push({x, y, r: 0, to: r});
  }

  /** dt : temps écoulé ; w : vitesse du disque (rad/s, sens des aiguilles d'une montre) ; a : son angle */
  step(dt: number, w: number, a = 0) {
    const n = Math.max(1, Math.ceil(dt * 31)), h = dt / n, dw = w - this.w; this.w = w;
    if (dw) this.turn(dw);
    this.slid -= FLAT.slide * w * dt; if (++this.old % 12 === 1 || this.old === 2) this.uneven();
    for (let i = 0; i < n; i++) { this.shape(); this.forces(h, w, a + w * h * i); this.pressure(); this.move(h); }
    this.small(dt);
  }
  /** poussée due à la chambre irrégulière (recalculée 5 fois par seconde : elle change très lentement) */
  private uneven() {
    const P = this.wells.map(([a, d, z, g], i) => { const t = a + this.slid + .3 * Math.sin(this.slid * 1.7 + g), D = d + .07 * Math.sin(this.slid * 2.3 + g * i); return [Math.cos(t) * D, Math.sin(t) * D, 1 / (z * z)]; });
    for (const e of this.cells) { let X = 0, Y = 0; for (const [x, y, q] of P) { const dx = this.px[e] - x, dy = this.py[e] - y, m = Math.exp(-.5 * (dx * dx + dy * dy) * q) * q; X += dx * m; Y += dy * m; } this.fx[e] = X * FLAT.wells; this.fy[e] = Y * FLAT.wells; }
  }
  /** direction et courbure du bord des poches (sur une image adoucie) */
  private shape() {
    const {N, c, s, nx, ny, k, cells, vol, c2} = this;
    for (let p = 0; p < 2; p++) {
      const f = p ? c2 : c, g = p ? s : c2;
      for (const e of cells) g[e] = f[e] * .25 + (f[e - 1] + f[e + 1] + f[e - N] + f[e + N]) * .125 + (f[e - N - 1] + f[e - N + 1] + f[e + N - 1] + f[e + N + 1]) * .0625;
    }
    for (const e of cells) { const gx = (s[e + 1] - s[e - 1]) * .5, gy = (s[e + N] - s[e - N]) * .5, m = Math.sqrt(gx * gx + gy * gy) + 1e-3; nx[e] = gx / m; ny[e] = gy / m; }
    for (const e of cells) { const q = (nx[e + 1] - nx[e - 1] + ny[e + N] - ny[e - N]) / (2 * this.dx), lim = .7 / this.dx; k[e] = vol[e] > .3 ? Math.max(-lim, Math.min(lim, q)) : 0; }
  }
  private forces(h: number, w: number, a: number) {
    const {N, c, u, v, u2, v2, wu, wv, k, cells, dx, fx, fy} = this, kl = w ? FLAT.drag : FLAT.coast, ka = w ? FLAT.airDrag : FLAT.airCoast, cf = FLAT.spin * w * w, tx = FLAT.tilt * Math.cos(1 - a) * (w ? 1 : 0), ty = FLAT.tilt * Math.sin(1 - a) * (w ? 1 : 0), sg = Math.min(FLAT.sigma, .15 * dx * dx * dx / h / h) / dx;            // bornée : reste stable avec un pas long
    for (const e of cells) {
      const x = this.px[e], y = this.py[e];
      if (wu[e]) {
        const X = x - dx / 2, vv = (v[e] + v[e - 1] + v[e + N] + v[e + N - 1]) * .25, f = (c[e] + c[e - 1]) * .5;
        const q = this.vel(u, wu, X - u[e] * h, y - vv * h, 0, .5) + h * (f * (cf * X + tx + fx[e]) - sg * (k[e] + k[e - 1]) * .5 * (c[e] - c[e - 1]));
        u2[e] = q * (1 - h * (ka + (kl - ka) * f));
      } else u2[e] = 0;
      if (wv[e]) {
        const Y = y - dx / 2, uu = (u[e] + u[e + 1] + u[e - N] + u[e - N + 1]) * .25, f = (c[e] + c[e - N]) * .5;
        const q = this.vel(v, wv, x - uu * h, Y - v[e] * h, .5, 0) + h * (f * (cf * Y + ty + fy[e]) - sg * (k[e] + k[e - N]) * .5 * (c[e] - c[e - N]));
        v2[e] = q * (1 - h * (ka + (kl - ka) * f));
      } else v2[e] = 0;
    }
    for (const [px, py, vx, vy, r] of this.todo) for (const e of cells) { const d = Math.hypot(this.px[e] - px, this.py[e] - py); if (d < r) { const f = 1 - d / r; if (wu[e]) u2[e] += vx * f; if (wv[e]) v2[e] += vy * f; } }
    this.todo.length = 0; this.u = u2; this.v = v2; this.u2 = u; this.v2 = v;
  }
  /** la chambre reste pleine : ce qui entre dans une case en ressort */
  private pressure() {
    const {N, u, v, wu, wv, inv, cells} = this;
    for (let i = 0; i < FLAT.iter; i++) for (let q = 0; q < cells.length; q++) {
      const e = cells[q], a = wu[e], b = wu[e + 1], c = wv[e], d = wv[e + N], f = (u[e + 1] * b - u[e] * a + v[e + N] * d - v[e] * c) * inv[e];
      u[e] += f; u[e + 1] -= f; v[e] += f; v[e + N] -= f;                              // (les faces fermées comptent pour zéro ; remises à zéro ensuite)
    }
    for (const e of cells) { if (!wu[e]) u[e] = 0; if (!wu[e + 1]) u[e + 1] = 0; if (!wv[e]) v[e] = 0; if (!wv[e + N]) v[e + N] = 0; }
  }
  /** déplace le liquide (ce qui quitte une case arrive dans la voisine) en gardant un bord net */
  private move(h: number) {
    const {N, c, c2, s, u, v, wu, wv, nx, ny, vol, cells, dx} = this; let top = 0;
    for (const e of cells) top = Math.max(top, Math.abs(u[e]), Math.abs(v[e]));
    const n = Math.min(8, Math.max(1, Math.ceil(top * h / dx / .35))), r = h / n / dx, A = FLAT.sharp;
    const lim = (a: number, b: number) => a * b <= 0 ? 0 : Math.abs(a) < Math.abs(b) ? (Math.abs(b) < 2 * Math.abs(a) ? b : 2 * a) : (Math.abs(a) < 2 * Math.abs(b) ? a : 2 * b);
    for (let i = 0; i < n; i++) {
      for (const e of cells) c2[e] = 0;
      for (const e of cells) for (let z = 0; z < 2; z++) {
        const D = z ? N : 1, op = z ? wv[e] : wu[e]; if (!op) continue; const q = (z ? v[e] : u[e]) * r, l = c[e - D], g = c[e], df = g - l;
        const val = q > 0 ? l + .5 * (1 - q) * lim(df, wv[e - D] || wu[e - D] ? l - c[e - 2 * D] : 0) : g - .5 * (1 + q) * lim(df, c[e + D] - g), m = (l + g) * .5, nn = z ? (ny[e] + ny[e - N]) * .5 : (nx[e] + nx[e - 1]) * .5;
        const fl = op * (q * val - A * (.62 * df - m * (1 - m) * nn)); c2[e] += fl; c2[e - D] -= fl;
      }
      let air = 0, edge = 0;
      for (const e of cells) { let t = Math.max(0, Math.min(1, c[e] + c2[e] / vol[e])); if (s[e] > .82) t += (1 - t) * .08; else if (s[e] < .18) t *= .92; c[e] = t; air += (1 - t) * vol[e]; edge += t * (1 - t) * vol[e]; }
      const fix = edge > 1e-3 ? Math.max(-.05, Math.min(.05, (air - this.air) / edge)) : 0; if (fix) for (const e of cells) c[e] += fix * c[e] * (1 - c[e]);      // volume d'air gardé
    }
  }
  /** petites bulles rondes (trop petites pour la grille) : emportées, avalées par les poches, arrachées quand ça secoue */
  private small(dt: number) {
    const L = this.bubbles;
    for (const b of L) {
      b.x += this.vel(this.u, this.wu, b.x, b.y, 0, .5) * dt; b.y += this.vel(this.v, this.wv, b.x, b.y, .5, 0) * dt;
      const d = Math.hypot(b.x, b.y) || 1e-6, t = Math.max(IN + b.r + .02, Math.min(OUT - b.r - .012, d)); b.x *= t / d; b.y *= t / d;
      if (this.at(b.x, b.y) < .45) b.to = 0; b.r += (b.to - b.r) * Math.min(1, dt * (b.to ? 5 : 9));
    }
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (a.to && b.to && Math.hypot(a.x - b.x, a.y - b.y) < (a.r + b.r) * .92) { const [p, q] = a.to > b.to ? [a, b] : [b, a]; p.to = Math.min(.045, Math.hypot(p.to, q.to)); q.to = 0; } }
    this.bubbles = L.filter(b => b.to || b.r > .003);
    this.shed += dt * Math.max(0, this.energy() - .35) * 14;
    while (this.shed > 1) { this.shed--; if (this.bubbles.length >= 26) continue; for (let i = 0; i < 60; i++) { const e = this.cells[(this.rnd() * this.cells.length) | 0]; if (this.c[e] > .3 && this.c[e] < .75) { const r = .009 + this.rnd() * .018; this.add(this.px[e] + this.nx[e] * (r + .05), this.py[e] + this.ny[e] * (r + .05), r); break; } } }
  }
  /** pousse le liquide autour d'un point (doigt) */
  push(x: number, y: number, vx: number, vy: number, r = .3) { if (this.todo.length < 8) this.todo.push([x, y, vx, vy, r]); }
  /** le disque change de vitesse, pas le liquide */
  turn(dw: number) { for (const e of this.cells) { this.u[e] += dw * this.py[e]; this.v[e] -= dw * this.px[e]; } }
  /** agitation moyenne par rapport au disque (0 = il tourne d'un bloc avec lui, ou il est posé) */
  energy() { let q = 0; for (const e of this.cells) q += this.u[e] ** 2 + this.v[e] ** 2; return Math.sqrt(q / this.cells.length); }
  /** part d'air, distance moyenne de l'air au centre */
  stats() { let m = 0, d = 0, t = 0; for (const e of this.cells) { const a = (1 - this.c[e]) * this.vol[e]; m += a; d += a * Math.hypot(this.px[e], this.py[e]); t += this.vol[e]; } return {air: m / t, r: d / m}; }
}
