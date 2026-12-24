/* =====================================================================
   DISQUE LIQUIDE : un liquide coloré enfermé entre deux couches transparentes, comme les vrais vinyles remplis.
   · Le mouvement est calculé dans le repère du disque (qui, lui, tourne tout seul en CSS) : au démarrage le liquide
     prend du retard, puis il est entraîné ; à l'arrêt il continue sur sa lancée et se calme. Le doigt le pousse aussi.
   · Dessin : une seule petite image WebGL, recopiée dans chaque disque visible. Rien ne tourne si aucun disque
     liquide n'est à l'écran, ni quand tout est calme.
   · Sans WebGL : rien n'est posé, le motif fixe (vinyl-style.ts) reste affiché.
   ===================================================================== */
import type {VinylStyle} from "./vinyl-style";

const N = 38, SIZE = 440, IN = .37, OUT = .955, TAU = Math.PI * 2;
interface Blob { x: number; y: number; vx: number; vy: number; r: number }
interface Disc { el: HTMLElement; cv: HTMLCanvasElement; g: CanvasRenderingContext2D; b: Blob[]; w: number; slip: number; calm: number; show: boolean; preview: boolean; off: () => void }

const VERT = "attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;varying vec2 p;uniform vec4 b[${N}];uniform vec3 c;uniform vec2 L;uniform float t;
void main(){
  float r=length(p);if(r>1.||r<.3){gl_FragColor=vec4(0.);return;}
  vec2 q=p+.011*vec2(sin(p.y*17.+t*.7)+sin(p.y*31.-t*.4)*.4,cos(p.x*15.-t*.6)+cos(p.x*29.+t*.5)*.4);
  float f=0.;vec2 g=vec2(0.);
  for(int i=0;i<${N};i++){vec2 d=q-b[i].xy;float k=.25/(b[i].z*b[i].z),w=1.-dot(d,d)*k;if(w>0.){f+=w*w;g-=4.*w*k*d;}}
  float wall=smoothstep(.99,.93,r)*smoothstep(.335,.385,r);f*=wall;
  float T=.5625,a=smoothstep(T-.035,T+.035,f),h=clamp((f-T)/1.15,0.,1.),dome=sqrt(h*(2.-h)),edge=1.-dome;
  vec2 n2=-g/(length(g)+1e-4)*edge+.10*vec2(sin(q.x*13.+q.y*7.+t*.5),cos(q.y*12.-q.x*6.-t*.45));vec3 n=normalize(vec3(n2,.3+dome));
  float v=.5+.5*sin(q.x*6.+q.y*9.+2.4*sin(q.y*7.-q.x*4.+t*.35)+t*.2);      /* courants plus clairs et plus foncés dans la goutte */
  vec3 col=c*(.5+.42*dome+.2*v);
  col+=(c*.8+.12)*pow(edge,1.4)*max(0.,dot(-n2,L));                    /* la lumière traverse et ressort de l'autre côté */
  vec3 H=normalize(vec3(L*.95,.8));float s=max(0.,dot(n,H));col+=vec3(1.)*(pow(s,90.)*.95+pow(s,14.)*.13);
  float sh=smoothstep(.1,T,f)*(1.-a)*.34;                               /* ombre douce sous la goutte */
  float o=a*mix(.8,.97,dome);gl_FragColor=vec4(min(col,1.)*o,o+sh);
}`;

let gl: WebGLRenderingContext | null = null, glc: HTMLCanvasElement | null = null, U: Record<string, WebGLUniformLocation | null> = {};
let discs: Disc[] = [], raf = 0, timer: ReturnType<typeof setInterval> | undefined, last = 0, clock = 0, color = [1, .42, .12];

function initGl(): boolean {
  if (gl) return !gl.isContextLost();
  try {
    glc = document.createElement("canvas"); glc.width = glc.height = SIZE;
    gl = glc.getContext("webgl", {alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true}) as WebGLRenderingContext | null; if (!gl) return false;
    const x = gl, pr = x.createProgram()!;
    ([[x.VERTEX_SHADER, VERT], [x.FRAGMENT_SHADER, FRAG]] as [number, string][]).forEach(([k, src]) => { const s = x.createShader(k)!; x.shaderSource(s, src); x.compileShader(s); x.attachShader(pr, s); });
    x.linkProgram(pr); if (!x.getProgramParameter(pr, x.LINK_STATUS)) { gl = null; return false; }
    x.useProgram(pr); x.bindBuffer(x.ARRAY_BUFFER, x.createBuffer()); x.bufferData(x.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), x.STATIC_DRAW);
    const a = x.getAttribLocation(pr, "a"); x.enableVertexAttribArray(a); x.vertexAttribPointer(a, 2, x.FLOAT, false, 0, 0); x.viewport(0, 0, SIZE, SIZE);
    U = {}; ["b", "c", "L", "t"].forEach(k => { U[k] = x.getUniformLocation(pr, k); });
    return true;
  } catch (e) { gl = null; return false; }
}

function blobs(): Blob[] {
  let s = 91; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, out: Blob[] = [];
  for (let i = 0; i < N; i++) {
    const a = r() * TAU, d = .46 + r() * .4;
    out.push({x: Math.cos(a) * d, y: Math.sin(a) * d, vx: 0, vy: 0, r: i < 19 ? .09 + r() * .07 : i < 28 ? .04 + r() * .025 : .018 + r() * .012});
  }
  return out;
}
/** angle du disque à l'écran (animation CSS) : la lumière, elle, ne tourne pas */
function angle(d: HTMLElement): number {
  try { const a = d.getAnimations()[0], n = a && a.effect && a.effect.getComputedTiming(); return n && n.progress != null ? n.progress * TAU : 0; } catch (e) { return 0; }
}

/** un pas de mouvement (pur : testé) ; dw = vitesse gagnée par le disque, drift = petit courant permanent */
export function step(b: Blob[], slip: number, dt: number, t: number, drift: number) {
  for (let i = 0; i < b.length; i++) {
    const p = b[i], d = Math.hypot(p.x, p.y) || 1e-4, near = .55 + .75 * (1 - Math.abs(d - .66) / .3);   // le long des parois, le liquide est retenu
    let ux = -p.y * slip * near, uy = p.x * slip * near;
    ux += drift * (Math.sin(p.y * 5.1 + t * .31) + .6 * Math.sin(p.y * 9.7 - t * .23 + 1)); uy += drift * (Math.sin(p.x * 4.7 - t * .27 + 2) + .6 * Math.sin(p.x * 8.9 + t * .19));
    const c0 = (p.x * p.vy - p.y * p.vx) / d, pull = c0 * c0 / d * dt + (d - .68) * .35 * dt;              // il tourne en rond (sinon tout s'entasse au bord) et tient le milieu
    p.vx -= p.x / d * pull; p.vy -= p.y / d * pull;
    const k = Math.min(1, dt * (p.r < .035 ? 7 : 4)); p.vx += (ux - p.vx) * k; p.vy += (uy - p.vy) * k;
    for (let j = i + 1; j < b.length; j++) {                                       // les gouttes se touchent, fusionnent, mais ne s'empilent pas
      const q = b[j], dx = q.x - p.x, dy = q.y - p.y, m = (p.r + q.r) * 1.12, e = dx * dx + dy * dy; if (e > m * m || e < 1e-9) continue;
      const l = Math.sqrt(e), f = (m - l) / m * 1.5 * dt, wp = q.r / (p.r + q.r); p.vx -= dx / l * f * wp; p.vy -= dy / l * f * wp; q.vx += dx / l * f * (1 - wp); q.vy += dy / l * f * (1 - wp);
    }
    p.x += p.vx * dt; p.y += p.vy * dt;
    const n = Math.hypot(p.x, p.y) || 1e-4, lo = IN + p.r * .75, hi = OUT - p.r * .8, c = Math.max(lo, Math.min(hi, n));
    if (c !== n) { const nx = p.x / n, ny = p.y / n, vn = p.vx * nx + p.vy * ny; p.x = nx * c; p.y = ny * c; p.vx -= vn * nx; p.vy -= vn * ny; }
  }
}

function draw(d: Disc) {
  if (!gl || !glc) return;
  const data = new Float32Array(N * 4); d.b.forEach((p, i) => { data[i * 4] = p.x; data[i * 4 + 1] = -p.y; data[i * 4 + 2] = p.r; });
  const a = angle(d.el) + Math.PI / 4;                                            // lumière fixe, en haut à droite
  gl.uniform4fv(U.b, data); gl.uniform3f(U.c, color[0], color[1], color[2]); gl.uniform2f(U.L, Math.cos(a), Math.sin(a)); gl.uniform1f(U.t, clock);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  d.g.clearRect(0, 0, SIZE, SIZE); d.g.drawImage(glc, 0, 0);
}

function mount(e: HTMLElement): Disc | null {
  const cv = document.createElement("canvas"); cv.className = "rg-liq"; cv.width = cv.height = SIZE; const g = cv.getContext("2d"); if (!g) return null;
  const d: Disc = {el: e, cv, g, b: blobs(), w: 0, slip: 1.6, calm: 0, show: true, preview: !!e.closest(".vyprev"), off: () => { /* */ }};
  const host = (e.closest(".rega,.vyprev") || e) as HTMLElement; let px = 0, py = 0, on = false;
  const at = (ev: PointerEvent) => { const r = e.parentElement!.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 2 - 1, y = (ev.clientY - r.top) / r.height * 2 - 1, a = -angle(e); return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
  const down = (ev: PointerEvent) => { [px, py] = at(ev); on = Math.hypot(px, py) < 1; if (on) push(px, py, 0, 0, true); };
  const move = (ev: PointerEvent) => { if (!on) return; const [x, y] = at(ev); push(x, y, x - px, y - py, false); px = x; py = y; };
  const up = () => { on = false; };
  const push = (x: number, y: number, dx: number, dy: number, tap: boolean) => {
    d.b.forEach(p => { const ex = p.x - x, ey = p.y - y, l = Math.hypot(ex, ey) || 1e-3; if (l > .42) return; const f = 1 - l / .42; if (tap) { p.vx += ex / l * f * .9; p.vy += ey / l * f * .9; } else { p.vx += dx * f * 9; p.vy += dy * f * 9; } });
    d.calm = 0; wake();
  };
  host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move); ["pointerup", "pointercancel", "pointerleave"].forEach(k => host.addEventListener(k, up));
  d.off = () => { host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move); ["pointerup", "pointercancel", "pointerleave"].forEach(k => host.removeEventListener(k, up)); cv.remove(); e.classList.remove("liq"); };
  e.insertBefore(cv, e.firstChild); e.classList.add("liq"); return d;
}

/** trouve les disques à l'écran (la platine est redessinée à chaque disque), lit leur vitesse */
function scan() {
  if (document.hidden) return;
  discs = discs.filter(d => { if (d.el.isConnected) return true; d.off(); return false; });
  document.querySelectorAll<HTMLElement>(".rg-disc").forEach(e => {
    const r = e.parentElement!.getBoundingClientRect(), show = r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    let d = discs.find(x => x.el === e);
    if (!d) { if (!show) return; const n = mount(e); if (!n) return; discs.push(d = n); draw(d); }
    if (show && !d.show) d.calm = 0;
    d.show = show;
    const dur = parseFloat(getComputedStyle(e).animationDuration) || 1.8, w = e.closest(".rega.spin") ? TAU / dur : 0;
    if (Math.abs(w - d.w) > .01) { d.slip = Math.max(-4, Math.min(4, d.slip - (w - d.w))); d.w = w; d.calm = 0; }
  });
  if (discs.some(busy)) wake();
}
const busy = (d: Disc) => d.show && (d.w > 0 || d.preview || d.calm < 7);
function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
function tick(now: number) {
  raf = 0; const dt = last ? Math.min(.034, (now - last) / 1000) : .016; last = now; clock += dt;
  let any = false;
  if (gl && gl.isContextLost()) { stopLiquid(); return; }
  for (const d of discs) {
    if (!busy(d)) continue; any = true;
    d.slip *= Math.exp(-dt * .6); d.calm = d.w || Math.abs(d.slip) > .05 ? 0 : d.calm + dt;
    const rest = d.w ? 1 : d.preview ? .8 : Math.max(0, 1 - d.calm / 7);
    step(d.b, d.slip - (d.w ? .22 : 0), dt, clock, .055 * rest);                    // en marche, le liquide traîne toujours un peu
    draw(d);
  }
  if (any) raf = requestAnimationFrame(tick);
}

export function runLiquid(s: VinylStyle) {
  const n = parseInt(s.secondaryColor.slice(1), 16); color = [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  if (!initGl()) return;
  if (!timer) timer = setInterval(scan, 250);
  scan(); discs.forEach(draw);
}
export function stopLiquid() {
  if (timer) clearInterval(timer); timer = undefined; if (raf) cancelAnimationFrame(raf); raf = 0;
  discs.forEach(d => d.off()); discs = [];
}
