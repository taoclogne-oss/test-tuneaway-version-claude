/* node tools/platines/photo.mjs "sortie.png|largeur|hauteur|paramètres|échelle" … */
import {createServer} from "vite"; import {spawnSync, spawn} from "node:child_process"; import {mkdtempSync} from "node:fs"; import {tmpdir} from "node:os"; import {join} from "node:path";
const jobs = process.argv.slice(2).map(a => a.split("|"));
const srv = await createServer({server: {port: 4392}, logLevel: "error"}); await srv.listen();
await Promise.all(jobs.map(([out, w, h, qs, sc = "1"]) => new Promise(r => { const p = spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", ["--headless=new", "--disable-sync", "--disable-extensions", "--no-first-run", "--hide-scrollbars", "--user-data-dir=" + mkdtempSync(join(tmpdir(), "plat-")), `--window-size=${w},${h}`, `--force-device-scale-factor=${sc}`, "--timeout=9000", "--virtual-time-budget=6000", "--screenshot=" + out, "http://localhost:4392/tools/platines/" + (/^(appli|styles)\?/.test(qs) ? qs.replace("?", ".html?") : "index.html?" + qs)], {stdio: "ignore"}); p.on("exit", r); })));
await srv.close(); process.exit(0);
