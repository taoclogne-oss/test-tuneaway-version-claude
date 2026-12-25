import {describe, it, expect, vi} from "vitest";
import {readFileSync} from "node:fs";
import {ACCENTS, accentVars, contrast} from "../src/design/accents";
const root = document.documentElement;
const fresh = async (set?: object) => { vi.resetModules(); localStorage.clear(); root.removeAttribute("style"); if (set) localStorage.setItem("ph17:set", JSON.stringify(set)); return import("../src/app/accent"); };

describe("couleur de l'appli", () => {
  it("les couleurs du logo sauf le noir ; l'orange officiel ne pose rien", () => {
    expect(ACCENTS.map(a => a[0])).toEqual(["orange", "blanc", "rouge", "rose", "jaune", "vert", "turquoise", "ciel", "bleu", "nuit", "violet", "bordeaux", "marron", "gris"]);
    expect(new Set(ACCENTS.map(a => a[2])).size).toBe(14);
    ["orange", "noir", undefined, 3].forEach(x => expect(accentVars(x)).toBeNull());
  });
  it("chaque couleur reste lisible : boutons, textes, en-têtes, visible sur le noir", () => {
    ACCENTS.slice(1).forEach(([id, , c]) => {
      const v = accentVars(id)!;
      expect(contrast(v["--on-cop"], c), id + " bouton").toBeGreaterThanOrEqual(4.5);
      expect(contrast(v["--head-ink"], c), id + " en-tête").toBeGreaterThanOrEqual(4.5);
      ["--copt", "--cop2", "--heart"].forEach(k => expect(contrast(v[k], "#1A1A1F"), id + " " + k).toBeGreaterThanOrEqual(5));
      expect(contrast(c, "#09090B"), id + " visible").toBeGreaterThanOrEqual(3.2);
      expect(contrast(v["--top"], "#FFFFFF"), id + " heure").toBeGreaterThanOrEqual(2.4);
    });
  });
  it("toutes les variables posées existent dans tokens.css (rien d'oublié, rien d'inventé)", () => {
    const css = readFileSync("src/design/tokens.css", "utf8"); Object.keys(accentVars("bleu")!).forEach(k => expect(css, k).toContain("  " + k + ":"));
  });
  it("choisie, gardée, remise au lancement ; retour à l'orange = plus rien de posé ; valeur abîmée ignorée", async () => {
    let a = await fresh(); a.applyAccent(); expect(root.getAttribute("style") || "").toBe(""); expect(localStorage.getItem("ph17:set")).toBeNull();
    const box = a.accentPicker(), tap = (k: string) => box.querySelector<HTMLButtonElement>(`[data-k=${k}]`)!.click();
    expect(box.querySelector(".on")!.textContent).toBe("Orange");
    tap("violet"); expect(root.style.getPropertyValue("--cop")).toBe(accentVars("violet")!["--cop"]); expect(box.querySelectorAll(".on")).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem("ph17:set")!).accent).toBe("violet");
    a = await fresh({accent: "vert"}); a.applyAccent(); expect(root.style.getPropertyValue("--cop")).toBe("#17A34A");
    a.setAccent("orange"); expect(root.style.getPropertyValue("--cop")).toBe("");
    a = await fresh({accent: "<b>"}); a.applyAccent(); expect(a.currentAccent()).toBe("orange"); expect(root.style.getPropertyValue("--cop")).toBe("");
  });
});
