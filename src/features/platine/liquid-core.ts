/* =====================================================================
   DISQUE LIQUIDE, le moteur : calcule (water.ts) et dessine (WebGL) chaque disque dans sa propre image.
   Il tourne normalement À PART de la page (liquid-worker.ts) : rien de ce que fait le site ne peut le bloquer, et il ne
   bloque rien. Vieux navigateur : le même moteur tourne dans la page (liquid.ts).
   La page ne lui envoie que des ordres : nouveau disque, couleur, vitesse, visible ou non, doigt.
   ===================================================================== */
import {Water, IN, OUT, LITE} from "./water";

export const SIZE = 520;
const MAXB = 26, FADE = 7;
export type Cmd =
  | {t: "new"; id: number; cv: OffscreenCanvas | HTMLCanvasElement}
  | {t: "color"; c: number[]}
  | {t: "spin"; id: number; w: number; a: number}                                // vitesse (rad/s) et angle du disque à cet instant
  | {t: "show"; id: number; on: boolean}
  | {t: "push"; id: number; x: number; y: number; vx: number; vy: number; r: number};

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

interface Disc { gl: WebGLRenderingContext; u: Record<string, WebGLUniformLocation | null>; b: Water; w: number; a: number; calm: number; show: boolean }

/** vitesse d'écoulement du temps quand le liquide se calme : 1 → 0 en douceur, il ralentit de plus en plus au lieu de se figer */
export const ease = (calm: number) => { const k = Math.max(0, 1 - calm / FADE); return k * k * (3 - 2 * k); };

export function liquidEngine(failed: (id: number) => void) {
  const discs = new Map<number, Disc>(); let color = [.5, .8, .07], raf = 0, last = 0, acc = 0, cost = 4, seen = 0, lite = false, map = new Uint8Array(0);
  const bub = new Float32Array(MAXB * 3);
  const later: (f: (t: number) => void) => number = typeof requestAnimationFrame === "function" ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16) as unknown as number;

  function setup(x: WebGLRenderingContext): Disc["u"] {
    const pr = x.createProgram()!; ([[x.VERTEX_SHADER, VERT], [x.FRAGMENT_SHADER, FRAG]] as [number, string][]).forEach(([k, src]) => { const s = x.createShader(k)!; x.shaderSource(s, src); x.compileShader(s); x.attachShader(pr, s); });
    x.bindAttribLocation(pr, 0, "a"); x.linkProgram(pr); if (!x.getProgramParameter(pr, x.LINK_STATUS)) throw new Error("webgl"); x.useProgram(pr);
    x.bindTexture(x.TEXTURE_2D, x.createTexture()); x.pixelStorei(x.UNPACK_ALIGNMENT, 1);
    ([[x.TEXTURE_MIN_FILTER, x.LINEAR], [x.TEXTURE_MAG_FILTER, x.LINEAR], [x.TEXTURE_WRAP_S, x.CLAMP_TO_EDGE], [x.TEXTURE_WRAP_T, x.CLAMP_TO_EDGE]]).forEach(([k, v]) => x.texParameteri(x.TEXTURE_2D, k, v));
    x.bindBuffer(x.ARRAY_BUFFER, x.createBuffer()); x.bufferData(x.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), x.STATIC_DRAW); x.vertexAttribPointer(0, 2, x.FLOAT, false, 0, 0); x.enableVertexAttribArray(0);
    x.viewport(0, 0, SIZE, SIZE); const u: Disc["u"] = {}; ["n", "c", "l", "b"].forEach(k => { u[k] = x.getUniformLocation(pr, k); }); return u;
  }
  function draw(d: Disc) {
    const x = d.gl, w = d.b, n = w.N * w.N, u = d.u; if (x.isContextLost()) return;
    if (map.length !== n) map = new Uint8Array(n);
    for (let i = 0; i < n; i++) map[i] = w.c[i] * 255 + .5;
    x.texImage2D(x.TEXTURE_2D, 0, x.LUMINANCE, w.N, w.N, 0, x.LUMINANCE, x.UNSIGNED_BYTE, map);
    bub.fill(0); for (let i = 0; i < w.bubbles.length && i < MAXB; i++) { const b = w.bubbles[i]; bub[i * 3] = b.x; bub[i * 3 + 1] = b.y; bub[i * 3 + 2] = b.r; }
    const a = -d.a - Math.PI / 4;                                                  // lumière fixe, en haut à droite
    x.uniform1f(u.n, w.N); x.uniform3f(u.c, color[0], color[1], color[2]); x.uniform2f(u.l, Math.cos(a), Math.sin(a)); x.uniform3fv(u.b, bub);
    x.clear(x.COLOR_BUFFER_BIT); x.drawArrays(x.TRIANGLES, 0, 3);
  }
  const busy = (d: Disc) => d.show && (d.w > 0 || d.calm < FADE);
  function wake() { if (!raf) { last = 0; raf = later(tick); } }
  function tick(now: number) {
    raf = 0; const el = last ? Math.min(.25, (now - last) / 1000) : 1 / 60; acc += el; last = now;
    /* un pas par image (une image sur deux au-delà de 75 par seconde) ; appareil lent : le moteur se laisse toujours 40 % de repos */
    const go = acc >= Math.max(1 / 76, cost / 600), real = acc, dt = Math.min(1 / 30, acc); let any = false; if (go) acc = 0;
    discs.forEach(d => {
      if (!busy(d)) return; any = true; if (!go) return;
      const t = performance.now(); d.a += d.w * real; d.b.step(dt * ease(d.calm), d.w, d.a); cost += (performance.now() - t - cost) * .05;
      d.calm = d.w || d.b.energy() > .09 ? Math.max(0, d.calm - real * 4) : d.calm + real; draw(d);
    });
    /* après une seconde de mesure, appareil trop lent : grille plus légère, en gardant les mêmes poches */
    if (go && any && !lite && ++seen > 60 && cost > 10) { lite = true; cost = 5; discs.forEach(d => { d.b = new Water(LITE, Math.random, d.b); }); }
    if (any) raf = later(tick);
  }

  return (m: Cmd) => {
    if (m.t === "color") { color = m.c; discs.forEach(draw); return; }
    if (m.t === "new") {
      try {
        m.cv.width = m.cv.height = SIZE; const x = m.cv.getContext("webgl", {alpha: true, premultipliedAlpha: true, antialias: false}) as WebGLRenderingContext | null; if (!x) throw new Error("webgl");
        const d: Disc = {gl: x, u: setup(x), b: new Water(lite ? LITE : undefined), w: 0, a: 0, calm: 0, show: true};
        /* le téléphone peut reprendre la carte graphique quand l'appli est en arrière-plan : on redessine au retour */
        m.cv.addEventListener("webglcontextlost", e => e.preventDefault()); m.cv.addEventListener("webglcontextrestored", () => { try { d.u = setup(x); draw(d); } catch (e) { /* motif fixe */ } });
        d.b.turn(-1.6);                                                            // il finit de bouger quand il apparaît : on voit que c'est liquide
        discs.set(m.id, d); draw(d); wake();
      } catch (e) { failed(m.id); }
      return;
    }
    const d = discs.get(m.id); if (!d) return;
    if (m.t === "spin") { d.w = m.w; d.a = m.a; }
    else if (m.t === "show") { d.show = m.on; if (m.on) draw(d); }
    else { d.b.push(m.x, m.y, m.vx, m.vy, m.r); d.calm = Math.min(d.calm, FADE * .3); }
    if (busy(d)) wake();
  };
}
