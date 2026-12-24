/* =====================================================================
   DISQUE LIQUIDE : une fine chambre transparente à moitié remplie d'eau colorée, comme les vrais vinyles remplis.
   · Le mouvement : water.ts (vraie simulation d'eau). L'eau ne tourne pas avec le disque : elle est entraînée par lui,
     retombe, éclabousse, et le doigt la pousse. L'image est donc posée SOUS le disque (sillons et macaron tournent par-dessus).
   · Dessin (WebGL) : les particules forment une carte d'épaisseur, puis une seule passe en tire la surface, la profondeur
     (voile clair en haut, couleur dense au fond) et l'écume. Une seule image, recopiée dans chaque disque visible.
   · Rien ne tourne si aucun disque liquide n'est à l'écran, ni quand l'eau est calme.
   · Sans WebGL : rien n'est posé, le motif fixe (vinyl-style.ts) reste affiché.
   ===================================================================== */
import type {VinylStyle} from "./vinyl-style";
import {Water, IN, OUT, LITE, grid, gap} from "./water";

const SIZE = 480, MAP = 300, TAU = Math.PI * 2, DT = 1 / 60;
interface Disc { el: HTMLElement; cv: HTMLCanvasElement; g: CanvasRenderingContext2D; b: Water; w: number; calm: number; show: boolean; off: () => void }

const PV = `attribute vec4 a;varying vec2 k;uniform float z;void main(){k=a.zw;gl_Position=vec4(a.x,-a.y,0.,1.);gl_PointSize=z;}`;
const PF = `precision mediump float;varying vec2 k;void main(){vec2 d=gl_PointCoord*2.-1.;float w=1.-dot(d,d);if(w<=0.)discard;w*=w*.16;gl_FragColor=vec4(w,w*k.x,w*k.y,w);}`;
const VERT = "attribute vec4 a;varying vec2 p;void main(){p=a.xy;gl_Position=vec4(a.xy,0.,1.);}";
const FRAG = `precision highp float;varying vec2 p;uniform sampler2D m;uniform vec3 c;uniform float t;
/* tout contre une paroi, on lit l'eau juste à côté : elle touche le bord, sans liseré */
vec3 at(vec2 q){float r=max(length(q),.01);return texture2D(m,q*(clamp(r,${(IN + .05).toFixed(3)},${(OUT - .05).toFixed(3)})/r)*.5+.5).rgb;}
void main(){
  float r=length(p);if(r>.99||r<.32){gl_FragColor=vec4(0.);return;}
  vec3 s=at(p);float e=1./${MAP}.;
  float a=smoothstep(.20,.34,s.r);
  vec2 g=vec2(at(p+vec2(2.*e,0.)).r-at(p-vec2(2.*e,0.)).r,at(p+vec2(0.,2.*e)).r-at(p-vec2(0.,2.*e)).r);
  float d=s.g/max(s.r,.01),f=s.b/max(s.r,.01);
  float haze=sin(p.x*9.+t*.5+3.*sin(p.y*5.-t*.3))*.5+sin(p.x*21.-t*.7+p.y*13.)*.3;           /* voile irrégulier sous la surface */
  float z=smoothstep(.0,.62,d+haze*.09*(1.-d));
  vec3 top=mix(c,vec3(.80,.90,1.),.34)*1.05,low=pow(c,vec3(1.45))*.74,col=mix(top,mix(c*.86,low,smoothstep(.35,1.,z)),smoothstep(0.,.55,z));
  float o=mix(.62,.965,smoothstep(0.,.5,z));
  float rim=a*(1.-smoothstep(.34,.62,s.r));                                                    /* ménisque : fin trait de lumière à la surface */
  float up=clamp(-g.y*2.2+.35,0.,1.);col+=vec3(.75,.85,.95)*rim*(.05+.40*up);o=mix(o,.85,rim*.6);
  col+=vec3(.10)*clamp(dot(normalize(g+1e-4),normalize(vec2(-.6,-.8))),0.,1.)*smoothstep(.02,.25,length(g));
  col=mix(col,vec3(.93,.97,1.),f*.42);
  o*=a*smoothstep(.988,.976,r)*smoothstep(.325,.335,r);
  gl_FragColor=vec4(min(col,1.)*o,o);
}`;

let gl: WebGLRenderingContext | null = null, glc: HTMLCanvasElement | null = null, pts: WebGLProgram, scr: WebGLProgram, fb: WebGLFramebuffer | null, tex: WebGLTexture | null, vb: WebGLBuffer | null, tri: WebGLBuffer | null;
let discs: Disc[] = [], raf = 0, timer: ReturnType<typeof setInterval> | undefined, last = 0, acc = 0, cost = 4, seen = 0, lite = false, clock = 0, color = [.07, .25, .56], data = new Float32Array(0);

function initGl(): boolean {
  if (gl) return !gl.isContextLost();
  try {
    glc = document.createElement("canvas"); glc.width = glc.height = SIZE;
    const x = glc.getContext("webgl", {alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true}) as WebGLRenderingContext | null; if (!x) return false;
    const prog = (v: string, f: string) => {
      const pr = x.createProgram()!; ([[x.VERTEX_SHADER, v], [x.FRAGMENT_SHADER, f]] as [number, string][]).forEach(([k, src]) => { const s = x.createShader(k)!; x.shaderSource(s, src); x.compileShader(s); x.attachShader(pr, s); });
      x.bindAttribLocation(pr, 0, "a"); x.linkProgram(pr); if (!x.getProgramParameter(pr, x.LINK_STATUS)) throw new Error("webgl"); return pr;
    };
    pts = prog(PV, PF); scr = prog(VERT, FRAG);
    tex = x.createTexture(); x.bindTexture(x.TEXTURE_2D, tex); x.texImage2D(x.TEXTURE_2D, 0, x.RGBA, MAP, MAP, 0, x.RGBA, x.UNSIGNED_BYTE, null);
    ([[x.TEXTURE_MIN_FILTER, x.LINEAR], [x.TEXTURE_MAG_FILTER, x.LINEAR], [x.TEXTURE_WRAP_S, x.CLAMP_TO_EDGE], [x.TEXTURE_WRAP_T, x.CLAMP_TO_EDGE]]).forEach(([k, v]) => x.texParameteri(x.TEXTURE_2D, k, v));
    fb = x.createFramebuffer(); x.bindFramebuffer(x.FRAMEBUFFER, fb); x.framebufferTexture2D(x.FRAMEBUFFER, x.COLOR_ATTACHMENT0, x.TEXTURE_2D, tex, 0);
    if (x.checkFramebufferStatus(x.FRAMEBUFFER) !== x.FRAMEBUFFER_COMPLETE) return false;
    vb = x.createBuffer(); tri = x.createBuffer(); x.bindBuffer(x.ARRAY_BUFFER, tri); x.bufferData(x.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 0, 3, -1, 0, 0, -1, 3, 0, 0]), x.STATIC_DRAW);
    x.enableVertexAttribArray(0); gl = x; return true;
  } catch (e) { gl = null; return false; }
}

function draw(d: Disc) {
  if (!gl || !glc) return; const x = gl, w = d.b;
  if (data.length !== w.n * 4) data = new Float32Array(w.n * 4);
  for (let i = 0, k = 0; i < w.n; i++) { data[k++] = w.x[i]; data[k++] = w.y[i]; data[k++] = w.deep[i]; data[k++] = w.foam[i]; }
  x.bindFramebuffer(x.FRAMEBUFFER, fb); x.viewport(0, 0, MAP, MAP); x.clearColor(0, 0, 0, 0); x.clear(x.COLOR_BUFFER_BIT);
  x.useProgram(pts); x.enable(x.BLEND); x.blendFunc(x.ONE, x.ONE); x.uniform1f(x.getUniformLocation(pts, "z"), MAP * 2.58 * gap());
  x.bindBuffer(x.ARRAY_BUFFER, vb); x.bufferData(x.ARRAY_BUFFER, data, x.DYNAMIC_DRAW); x.vertexAttribPointer(0, 4, x.FLOAT, false, 0, 0); x.drawArrays(x.POINTS, 0, w.n);
  x.bindFramebuffer(x.FRAMEBUFFER, null); x.viewport(0, 0, SIZE, SIZE); x.disable(x.BLEND); x.clear(x.COLOR_BUFFER_BIT);
  x.useProgram(scr); x.uniform3f(x.getUniformLocation(scr, "c"), color[0], color[1], color[2]); x.uniform1f(x.getUniformLocation(scr, "t"), clock);
  x.bindBuffer(x.ARRAY_BUFFER, tri); x.vertexAttribPointer(0, 4, x.FLOAT, false, 0, 0); x.drawArrays(x.TRIANGLES, 0, 3);
  d.g.clearRect(0, 0, SIZE, SIZE); d.g.drawImage(glc, 0, 0);
}

function mount(e: HTMLElement): Disc | null {
  const cv = document.createElement("canvas"); cv.className = "rg-liq"; cv.width = cv.height = SIZE; const g = cv.getContext("2d"); if (!g) return null;
  const d: Disc = {el: e, cv, g, b: new Water(.03, -.42), w: 0, calm: 0, show: true, off: () => { /* */ }};
  const host = (e.closest(".rega,.vyprev") || e) as HTMLElement; let px = 0, py = 0, on = false;
  const at = (ev: PointerEvent) => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * 2 - 1, (ev.clientY - r.top) / r.height * 2 - 1]; };
  const stir = () => { d.calm = 0; wake(); };
  const down = (ev: PointerEvent) => { [px, py] = at(ev); on = Math.hypot(px, py) < 1; if (on) { d.b.push(px, py, px >= 0 ? -1.6 : 1.6, -2.4, .5); stir(); } };
  const move = (ev: PointerEvent) => { if (!on) return; const [x, y] = at(ev); d.b.push(x, y, (x - px) * 14, (y - py) * 14); px = x; py = y; stir(); };
  const up = () => { on = false; }, ends = ["pointerup", "pointercancel", "pointerleave"] as const;
  host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move); ends.forEach(k => host.addEventListener(k, up));
  d.off = () => { host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move); ends.forEach(k => host.removeEventListener(k, up)); cv.remove(); e.classList.remove("liq"); };
  e.parentElement!.insertBefore(cv, e); e.classList.add("liq"); return d;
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
const busy = (d: Disc) => d.show && (d.w > 0 || d.calm < 1.5);
function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
function tick(now: number) {
  raf = 0; if (gl && gl.isContextLost()) { stopLiquid(); return; }
  acc = Math.min(.05, acc + (last ? (now - last) / 1000 : DT)); last = now;
  /* 60 pas par seconde, même sur un écran à 120 ; téléphone lent : un seul pas plus long par image, jamais de retard qui s'accumule */
  const slow = cost > 7, n = slow ? +(acc >= DT * .85) : Math.min(2, Math.floor(acc / DT + .15)), dt = slow ? Math.min(1 / 32, acc) : DT; acc = slow ? (n ? 0 : acc) : Math.max(0, acc - n * DT);
  let any = false;
  for (const d of discs) {
    if (!busy(d)) continue; any = true; if (!n) continue;
    const t = performance.now(); for (let k = 0; k < n; k++) d.b.step(dt, d.w); cost += ((performance.now() - t) / n - cost) * .05;
    d.calm = d.w || d.b.energy() > .12 ? 0 : d.calm + n * dt; draw(d);
  }
  /* après une seconde de mesure, téléphone trop lent : on passe à une eau plus légère, à la même hauteur et la même pente */
  if (n && any && !lite && ++seen > 45 && cost > 8) {
    lite = true; grid(LITE); cost = 5;
    for (const d of discs) { let m = 0; for (let i = 0; i < d.b.n; i++) m += d.b.x[i]; d.b = new Water(.03, m / d.b.n * 2); }
  }
  clock += n * dt; if (any) raf = requestAnimationFrame(tick);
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
