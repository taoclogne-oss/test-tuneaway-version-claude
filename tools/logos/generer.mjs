// Fabrique les fichiers d'icône de chaque couleur du logo, avec Edge sans fenêtre (rien à installer).
//   node tools/logos/generer.mjs      (depuis le dossier phono ; à relancer si src/design/logo-art.ts change)
// Racine de public/ = logo officiel. public/logos/ = les autres : <id>-192.png (iPhone + Android), <id>-512.webp, <id>-rond.webp (Android), <id>.webmanifest
import {logoSvg, LOGO_IDS, LOGO_DEFAULT} from "../../src/design/logo-art.ts";
import {readFileSync, writeFileSync, mkdtempSync, rmSync, mkdirSync} from "node:fs"; import {execFile} from "node:child_process"; import {join, resolve} from "node:path"; import {tmpdir} from "node:os"; import {pathToFileURL} from "node:url";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", pub = resolve("public"), out = join(pub, "logos"), ROND = .85; mkdirSync(out, {recursive: true});
const jobs = [];
for (const id of LOGO_IDS) {
  const s = logoSvg(id), m = logoSvg(id, {scale: ROND});
  if (id === LOGO_DEFAULT) jobs.push([join(pub, "icon-192.png"), s, 192, "png"], [join(pub, "icon-512.png"), s, 512, "png"], [join(pub, "icon-maskable-512.png"), m, 512, "png"], [join(pub, "apple-touch-icon.png"), s, 180, "png"]);
  else jobs.push([join(out, id + "-192.png"), s, 192, "png"], [join(out, id + "-512.webp"), s, 512, "webp"], [join(out, id + "-rond.webp"), m, 512, "webp"]);
}
const run = list => new Promise((ok, ko) => {
  const dir = mkdtempSync(join(tmpdir(), "logos-")), page = join(dir, "p.html");
  writeFileSync(page, `<!doctype html><meta charset=utf8><body><script>const J=${JSON.stringify(list.map(([, s, z, t]) => [s, z, t]))},r=[];let reste=J.length;
J.forEach(([s,z,t],i)=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=c.height=z;c.getContext("2d").drawImage(im,0,0,z,z);r.push(i+":"+c.toDataURL("image/"+t,.92).split(",")[1]);if(!--reste){const p=document.createElement("pre");p.textContent="@@"+r.join("|")+"@@";document.body.append(p)}};im.src="data:image/svg+xml,"+encodeURIComponent(s)})</script>`);
  execFile(EDGE, ["--headless=new", "--disable-gpu", "--user-data-dir=" + join(dir, "u"), "--virtual-time-budget=20000", "--dump-dom", pathToFileURL(page).href], {maxBuffer: 1 << 28, timeout: 90000}, (e, txt) => {
    try { rmSync(dir, {recursive: true, force: true, maxRetries: 5}); } catch { /* Edge finit de se fermer */ }
    const m = /@@([^@]+)@@<\/pre>/.exec(txt || ""); if (!m) return ko(e || new Error("Edge n'a rien rendu"));
    const r = m[1].split("|"); if (r.length !== list.length) return ko(new Error("images manquantes"));
    r.forEach(x => { const k = x.indexOf(":"); writeFileSync(list[+x.slice(0, k)][0], Buffer.from(x.slice(k + 1), "base64")); }); ok();
  });
});
/* par paquets de 12, trois à la fois */
const packs = []; while (jobs.length) packs.push(jobs.splice(0, 12)); const total = packs.flat().length;
await Promise.all([0, 1, 2].map(async () => { while (packs.length) await run(packs.shift()); }));
writeFileSync(join(pub, "favicon.svg"), logoSvg(LOGO_DEFAULT, {round: true}));
/* une fiche d'installation par couleur : même appli (« id »), autre icône. ?logo= : sur iPhone, l'app installée a sa propre mémoire, c'est ainsi qu'elle connaît sa couleur */
const base = JSON.parse(readFileSync(join(pub, "manifest.webmanifest"), "utf8"));
for (const id of LOGO_IDS) if (id !== LOGO_DEFAULT) writeFileSync(join(out, id + ".webmanifest"), JSON.stringify({...base, start_url: "../index.html?logo=" + id, scope: "../", icons: [
  {src: id + "-192.png", sizes: "192x192", type: "image/png", purpose: "any"}, {src: id + "-512.webp", sizes: "512x512", type: "image/webp", purpose: "any"}, {src: id + "-rond.webp", sizes: "512x512", type: "image/webp", purpose: "maskable"}]}) + "\n");
console.log(total + " images, " + (LOGO_IDS.length - 1) + " fiches d'installation");
