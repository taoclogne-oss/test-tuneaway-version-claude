import {describe, it, expect, beforeEach, vi} from "vitest";
import {existsSync, readFileSync} from "node:fs";
import {LOGO_ART, LOGO_IDS, LOGO_DEFAULT, logoSvg} from "../src/design/logo-art";

const HEAD = '<link rel="manifest" href="./manifest.webmanifest?v=11"><link rel="apple-touch-icon" href="./apple-touch-icon.png?v=11"><link rel="icon" type="image/svg+xml" href="./favicon.svg?v=11"><link rel="icon" type="image/png" sizes="192x192" href="./icon-192.png?v=11">';
const href = (s: string) => document.querySelector(s)!.getAttribute("href");
const fresh = async (set?: object) => { vi.resetModules(); localStorage.clear(); if (set) localStorage.setItem("ph17:set", JSON.stringify(set)); document.head.innerHTML = HEAD; document.body.innerHTML = ""; return import("../src/core/logo"); };

describe("logo", () => {
  beforeEach(() => localStorage.clear());

  it("60 logos (15 couleurs × 4 styles), tous différents ou presque, et l'orange nuancé est l'officiel", () => {
    expect(LOGO_ART).toHaveLength(15); expect(LOGO_IDS).toHaveLength(60); expect(LOGO_DEFAULT).toBe("orange-nuance");
    expect(new Set(LOGO_IDS.map(id => logoSvg(id))).size).toBe(60);
    LOGO_IDS.forEach(id => expect(logoSvg(id)).not.toMatch(/undefined|NaN/));
    expect(logoSvg("n'importe quoi")).toBe(logoSvg(LOGO_DEFAULT));
    expect(readFileSync("public/favicon.svg", "utf8")).toBe(logoSvg(LOGO_DEFAULT, {round: true}));   // fichiers à jour : sinon relancer tools/logos/generer.mjs
  });

  it("chaque couleur a ses icônes et sa fiche d'installation : même appli, même adresse, sa couleur", () => {
    const main = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8"));
    expect(main.id).toBe("/test-tuneaway-version-claude/index.html");
    LOGO_IDS.filter(id => id !== LOGO_DEFAULT).forEach(id => {
      const m = JSON.parse(readFileSync(`public/logos/${id}.webmanifest`, "utf8"));
      expect([m.id, m.name, m.scope, m.start_url]).toEqual([main.id, main.name, "../", "../index.html?logo=" + id]);
      m.icons.forEach((i: {src: string}) => expect(existsSync("public/logos/" + i.src), i.src).toBe(true));
    });
  });

  it("sans choix : rien ne bouge ; un choix change les liens et les logos affichés, il est gardé ; retour à l'officiel possible", async () => {
    const l = await fresh(); l.applyLogo();
    expect(document.head.innerHTML.replace(/ data-first="[^"]*"/g, "")).toContain('href="./manifest.webmanifest?v=11"'); expect(localStorage.getItem("ph17:set")).toBeNull();
    const im = l.logoImg(30); document.body.append(im);
    l.setLogo("bleu-degrade");
    expect(href("[rel=manifest]")).toBe("logos/bleu-degrade.webmanifest"); expect(href("[rel=apple-touch-icon]")).toBe("logos/bleu-degrade-192.png");
    expect(im.src).toBe(l.logoUrl("bleu-degrade")); expect(JSON.parse(localStorage.getItem("ph17:set")!).logo).toBe("bleu-degrade");
    l.setLogo("inconnu"); expect(l.currentLogo()).toBe("bleu-degrade");
    l.setLogo(LOGO_DEFAULT);
    expect(href("[rel=manifest]")).toBe("./manifest.webmanifest?v=11"); expect(href("[rel=apple-touch-icon]")).toBe("./apple-touch-icon.png?v=11");
  });

  it("app installée sur iPhone (mémoire vide) : la couleur vient de l'adresse ; un choix fait ensuite passe avant ; une valeur abîmée est ignorée", async () => {
    let l = await fresh(); expect(l.currentLogo("?logo=vert-uni")).toBe("vert-uni"); expect(l.currentLogo("?logo=<b>")).toBe(LOGO_DEFAULT);
    l = await fresh({logo: "rose-uni"}); expect(l.currentLogo("?logo=vert-uni")).toBe("rose-uni");
    l = await fresh({logo: 12}); expect(l.currentLogo("")).toBe(LOGO_DEFAULT);
  });

  it("lien « ?logo= » ouvert dans Safari : il remplace le choix d'avant et l'adresse redevient normale ; dans l'app installée, rien n'est touché", async () => {
    let l = await fresh({logo: "rose-uni"}); history.replaceState(null, "", "/?logo=vert-uni#bac=1");
    l.adoptLogo(true); expect(l.currentLogo()).toBe("rose-uni"); expect(location.search).toBe("?logo=vert-uni");
    l.adoptLogo(false); expect(l.currentLogo()).toBe("vert-uni"); expect(location.pathname + location.search + location.hash).toBe("/#bac=1");
    l = await fresh(); history.replaceState(null, "", "/?logo=faux"); l.adoptLogo(false); expect(localStorage.getItem("ph17:set")).toBeNull(); expect(location.search).toBe("");
    l.setLogo("bleu-uni"); history.replaceState(null, "", "/index.html"); expect(l.logoLink()).toBe(location.origin + "/?logo=bleu-uni"); history.replaceState(null, "", "/");
  });

  it("version d'essai (/next/) : orange au départ même si une couleur est choisie sur le site principal ; chaque version garde son choix", async () => {
    let l = await fresh({logo: "violet-uni", accent: "violet"}); const a = await import("../src/app/accent");
    expect(l.currentLogo()).toBe("violet-uni"); expect(a.currentAccent()).toBe("violet");
    history.replaceState(null, "", "/next/"); expect(l.currentLogo()).toBe(LOGO_DEFAULT); expect(a.currentAccent()).toBe("orange");
    l.setLogo("vert-uni"); a.setAccent("bleu"); expect(l.currentLogo()).toBe("vert-uni"); expect(a.currentAccent()).toBe("bleu");
    history.replaceState(null, "", "/"); expect(l.currentLogo()).toBe("violet-uni"); expect(a.currentAccent()).toBe("violet");
    l = await fresh(); expect(l.currentLogo()).toBe(LOGO_DEFAULT);
  });

  it("changer l'icône d'un iPhone : l'ancienne n'est supprimée qu'à la toute fin ; export ou compte selon le cas", async () => {
    await fresh(); document.body.innerHTML = '<div id="scrim"></div><div id="sheet"><div id="sheetin"></div></div><div id="toast"></div>';
    const p = await import("../src/features/collection/logo-picker"), save = vi.fn(), steps = () => [...document.querySelectorAll("#sheetin li p")].map(x => x.textContent!);
    p.openIconSwap({save}); expect(steps()).toHaveLength(5); expect(steps()[0]).toMatch(/Exporte/); expect(steps()[3]).toMatch(/Importer/); expect(steps()[4]).toMatch(/supprime l'ancienne/);
    document.querySelector<HTMLButtonElement>("#sheetin li .pill")!.click(); expect(save).toHaveBeenCalled();
    p.openIconSwap({account: true, save}); expect(steps()).toHaveLength(4); expect(steps()[2]).toMatch(/connecte-toi/);
    p.openIconSwap(); expect(steps()).toHaveLength(3);
  });

  it("le réglage : 4 styles, 15 couleurs ; le style est gardé quand on change de couleur ; dans le tuto, il s'ouvre et se referme", async () => {
    const l = await fresh(), p = await import("../src/features/collection/logo-picker");
    const box = p.logoPicker({preview: true}); document.body.append(box);
    const tap = (n: string) => [...box.querySelectorAll<HTMLButtonElement>(".ttth")].find(b => b.textContent === n)!.click();
    expect([...box.querySelectorAll(".lgrow")].map(r => r.children.length)).toEqual([4, 15]);
    expect([...box.querySelectorAll(".on")].map(b => b.textContent)).toEqual(["Nuancé", "Orange"]);
    tap("Dégradé"); tap("Violet"); expect(l.currentLogo()).toBe("violet-degrade");
    expect(box.querySelector<HTMLImageElement>(".lgprev img")!.src).toBe(l.logoUrl("violet-degrade"));
    const c = p.logoChoice(), b = c.querySelector<HTMLButtonElement>(".pill")!; document.body.append(c);
    b.click(); expect(c.querySelectorAll(".lgrow")).toHaveLength(2); expect(b.textContent).toBe("Valider");
    b.click(); expect(c.querySelector(".lgset")).toBeNull();
  });
});
