/* =====================================================================
   DISQUE LIQUIDE : une fine chambre transparente presque pleine de liquide coloré, avec des poches d'air, posée à plat sur
   le plateau (vue de dessus), comme les vrais vinyles remplis.
   · Le mouvement : water.ts (vraie simulation, dans le repère du disque) → l'image tourne avec le disque.
   · Dessin (WebGL) : une petite image « part de liquide », agrandie en douceur, plus les petites bulles ; une passe en tire
     le bord net des poches, leur ombre et les reflets (la lumière, elle, ne tourne pas).
   · Rien ne tourne si aucun disque liquide n'est à l'écran, ni quand le liquide est calme.
   · Sans WebGL : rien n'est posé, le motif fixe (vinyl-style.ts) reste affiché.
   ===================================================================== */
import type {VinylStyle} from "./vinyl-style";
import {Water, IN, OUT, LITE} from "./water";

const SIZE = 520, TAU = Math.PI * 2, DT = 1 / 60, MAXB = 26;
interface Disc { el: HTMLElement; cv: HTMLCanvasElement; g: CanvasRenderingContext2D; b: Water; w: number; calm: number; show: boolean; off: () => void }

const VERT = "attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x,-a.y);gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;varying vec2 p;uniform sampler2D m;uniform float n;uniform vec3 c;uniform vec2 l;uniform vec3 b[${MAXB}];
/* agrandissement doux (B-spline) : bords de poches lisses, sans escalier */
float at(vec2 q){vec2 x=(q*.5+.5)*n-.5,i=floor(x),f=x-i,f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/n,h1=(i+1.5+w3/g1)/n;
  return g0.y*(g0.x*texture2D(m,h0).r+g1.x*texture2D(m,vec2(h1.x,h0.y)).r)+g1.y*(g0.x*texture2D(m,vec2(h0.x,h1.y)).r+g1.x*texture2D(m,h1).r);}
void main(){
  float r=length(p);if(r>1.||r<.3){gl_FragColor=vec4(0.);return;}
  float e=1.6/${SIZE}.,k=.022,s=at(p);
  vec2 g=vec2(at(p+vec2(k,0.))-at(p-vec2(k,0.)),at(p+vec2(0.,k))-at(p-vec2(0.,k)))/(2.*k);
  float d=(s-.5)/max(length(g),4.);                                    /* distance signée au bord de la poche (+ = liquide) */
  vec2 o=g/max(length(g),.001);
  for(int i=0;i<${MAXB};i++){vec3 q=b[i];vec2 v=p-q.xy;float t=length(v),z=t-q.z;if(q.z>.002&&z<d){d=z;o=v/max(t,.001);}}
  float a=smoothstep(-e,e,d),lit=dot(o,l);                               /* l = d'où vient la lumière */
  float cloud=sin(p.x*3.1+1.7*sin(p.y*2.3))*.5+sin(p.y*4.3-p.x*2.7)*.35;
  vec3 liq=c*(.90+.09*cloud+.30*dot(p,l));liq+=(1.-c)*.05*(1.+dot(p,l));
  liq*=1.-.26*exp(-d*d/.00010)-.10*exp(-max(d,0.)/.03);                  /* bord plus foncé : le liquide y remonte */
  liq+=vec3(.20)*exp(-(d-.011)*(d-.011)/.00004)*max(lit,0.);
  float sh=exp(-max(-d,0.)/.03);vec3 air=mix(vec3(.95,.99,.97),c,.10);float ao=.50+.10*dot(p,l)+.12*sh*max(-lit,0.)+.18*exp(-d*d/.00005)*max(-lit,0.);
  air=mix(air,c*.55,.42*sh*max(lit,0.));
  vec4 q=mix(vec4(air*ao,ao),vec4(min(liq,1.)*.9,.9),a);
  float ch=smoothstep(${OUT.toFixed(3)}+e,${OUT.toFixed(3)}-e,r)*smoothstep(${IN.toFixed(3)}-e,${IN.toFixed(3)}+e,r);q*=ch;
  /* anneau transparent autour de la chambre : fines arêtes qui prennent la lumière */
  float ln=exp(-pow((r-${(OUT + .006).toFixed(3)})/.004,2.))*.55+exp(-pow((r-.945)/.005,2.))*.30+exp(-pow((r-.985)/.006,2.))*.5;
  float la=ln*(.45+.55*abs(dot(p/r,l)));q+=(1.-q.a)*vec4(mix(vec3(.80,.95,.95),c,.12)*la,la);
  gl_FragColor=q;
}`;

let gl: WebGLRenderingContext | null = null, glc: HTMLCanvasElement | null = null, scr: WebGLProgram, tri: WebGLBuffer | null;
let discs: Disc[] = [], raf = 0, timer: ReturnType<typeof setInterval> | undefined, last = 0, acc = 0, cost = 4, seen = 0, lite = false, color = [.07, .25, .56], map = new Uint8Array(0);
const loc: Record<string, WebGLUniformLocation> = {}, bub = new Float32Array(MAXB * 3);

function initGl(): boolean {
  if (gl) return !gl.isContextLost();
  try {
    glc = document.createElement("canvas"); glc.width = glc.height = SIZE;
    const x = glc.getContext("webgl", {alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true}) as WebGLRenderingContext | null; if (!x) return false;
    const prog = (v: string, f: string) => {
      const pr = x.createProgram()!; ([[x.VERTEX_SHADER, v], [x.FRAGMENT_SHADER, f]] as [number, string][]).forEach(([k, src]) => { const s = x.createShader(k)!; x.shaderSource(s, src); x.compileShader(s); x.attachShader(pr, s); });
      x.bindAttribLocation(pr, 0, "a"); x.linkProgram(pr); if (!x.getProgramParameter(pr, x.LINK_STATUS)) throw new Error("webgl"); return pr;
    };
    scr = prog(VERT, FRAG); x.useProgram(scr);
    x.bindTexture(x.TEXTURE_2D, x.createTexture()); x.pixelStorei(x.UNPACK_ALIGNMENT, 1);
    ([[x.TEXTURE_MIN_FILTER, x.LINEAR], [x.TEXTURE_MAG_FILTER, x.LINEAR], [x.TEXTURE_WRAP_S, x.CLAMP_TO_EDGE], [x.TEXTURE_WRAP_T, x.CLAMP_TO_EDGE]]).forEach(([k, v]) => x.texParameteri(x.TEXTURE_2D, k, v));
    tri = x.createBuffer(); x.bindBuffer(x.ARRAY_BUFFER, tri); x.bufferData(x.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), x.STATIC_DRAW); x.vertexAttribPointer(0, 2, x.FLOAT, false, 0, 0);
    x.enableVertexAttribArray(0); gl = x; return true;
  } catch (e) { gl = null; return false; }
}

/** angle du disque à l'écran (animation CSS) */
function angle(d: HTMLElement): number {
  try { const a = d.getAnimations()[0], n = a && a.effect && a.effect.getComputedTiming(); return n && n.progress != null ? n.progress * TAU : 0; } catch (e) { return 0; }
}

function draw(d: Disc) {
  if (!gl || !glc) return; const x = gl, w = d.b, n = w.N * w.N, u = (k: string) => loc[k] || (loc[k] = x.getUniformLocation(scr, k)!);
  if (map.length !== n) map = new Uint8Array(n);
  for (let i = 0; i < n; i++) map[i] = w.c[i] * 255 + .5;
  x.texImage2D(x.TEXTURE_2D, 0, x.LUMINANCE, w.N, w.N, 0, x.LUMINANCE, x.UNSIGNED_BYTE, map);
  bub.fill(0); w.bubbles.slice(0, MAXB).forEach((b, i) => { bub[i * 3] = b.x; bub[i * 3 + 1] = b.y; bub[i * 3 + 2] = b.r; });
  const a = -angle(d.el) - Math.PI / 4;                                            // lumière fixe, en haut à droite
  x.viewport(0, 0, SIZE, SIZE); x.uniform1f(u("n"), w.N); x.uniform3f(u("c"), color[0], color[1], color[2]); x.uniform2f(u("l"), Math.cos(a), Math.sin(a)); x.uniform3fv(u("b"), bub);
  x.clear(x.COLOR_BUFFER_BIT); x.drawArrays(x.TRIANGLES, 0, 3);
  d.g.clearRect(0, 0, SIZE, SIZE); d.g.drawImage(glc, 0, 0);
}

function mount(e: HTMLElement): Disc | null {
  const cv = document.createElement("canvas"); cv.className = "rg-liq"; cv.width = cv.height = SIZE; const g = cv.getContext("2d"); if (!g) return null;
  const d: Disc = {el: e, cv, g, b: new Water(lite ? LITE : undefined), w: 0, calm: 0, show: true, off: () => { /* */ }};
  const host = (e.closest(".rega,.vyprev") || e) as HTMLElement; let px = 0, py = 0, on = false;
  const at = (ev: PointerEvent) => {                                               // point touché, dans le repère du disque
    const r = e.parentElement!.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 2 - 1, y = (ev.clientY - r.top) / r.height * 2 - 1, a = -angle(e);
    return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  };
  const stir = () => { d.calm = 0; wake(); };
  const down = (ev: PointerEvent) => { [px, py] = at(ev); const r = Math.hypot(px, py); on = r < 1; if (on && r > .1) { d.b.push(px, py, -py / r * 2.4, px / r * 2.4, .34); stir(); } };
  const move = (ev: PointerEvent) => { if (!on) return; const [x, y] = at(ev); d.b.push(x, y, (x - px) * 16, (y - py) * 16); px = x; py = y; stir(); };
  const up = () => { on = false; }, ends = ["pointerup", "pointercancel", "pointerleave"] as const;
  host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move); ends.forEach(k => host.addEventListener(k, up));
  d.off = () => { host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move); ends.forEach(k => host.removeEventListener(k, up)); cv.remove(); e.classList.remove("liq"); };
  d.b.turn(-1.6);                                                                  // il finit de bouger quand il apparaît : on voit que c'est liquide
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
    if (Math.abs(w - d.w) > .01) { d.w = w; d.calm = 0; }
  });
  if (discs.some(busy)) wake();
}
const busy = (d: Disc) => d.show && (d.w > 0 || d.calm < 1);
function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
function tick(now: number) {
  raf = 0; if (gl && gl.isContextLost()) { stopLiquid(); return; }
  acc = Math.min(.1, acc + (last ? (now - last) / 1000 : DT)); last = now;
  /* 60 pas par seconde, même sur un écran à 120 ; téléphone lent : un seul pas à la fois, et jamais plus de 40 % du temps pour le liquide (le disque, lui, tourne toujours en CSS) */
  const slow = cost > 7, n = slow ? +(acc >= Math.max(DT * .85, Math.min(.09, cost * .0025))) : Math.min(2, Math.floor(acc / DT + .15)), dt = slow ? Math.min(1 / 32, acc) : DT; acc = slow ? (n ? 0 : acc) : Math.max(0, acc - n * DT);
  let any = false;
  for (const d of discs) {
    if (!busy(d)) continue; any = true; if (!n) continue;
    const a = angle(d.el), t = performance.now(); for (let k = 0; k < n; k++) d.b.step(dt, d.w, a); cost += ((performance.now() - t) / n - cost) * .05;
    d.calm = d.w || d.b.energy() > .05 ? 0 : d.calm + n * dt; draw(d);
  }
  /* après une seconde de mesure, téléphone trop lent : on passe à une grille plus légère, en gardant les mêmes poches */
  if (n && any && !lite && ++seen > 45 && cost > 8) {
    lite = true; cost = 5; for (const d of discs) d.b = new Water(LITE, Math.random, d.b);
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
