/* Finition de la platine : couleur + matériau (reprise de l'ancien réglage, teintes lisibles, noyer seulement en bois). */
import {describe, it, expect} from "vitest";
import {ttLook, fixLook, colorsFor, finishVars, surfaceOf, luminance, TT_MATS, TT_COLORS, finishThumb} from "../src/features/platine/finish";

describe("finition de la platine", () => {
  it("reprend l'ancien réglage : bois → bois noyer ; noir / blanc / rouge → mat ; graphite ou rien → mat noir", () => {
    expect(ttLook({ttTheme: "bois"})).toEqual({color: "noyer", mat: "bois"});
    expect(ttLook({ttTheme: "rouge"})).toEqual({color: "rouge", mat: "mat"});
    expect(ttLook({ttTheme: "blanc"})).toEqual({color: "blanc", mat: "mat"});
    expect(ttLook({ttTheme: "graphite"})).toEqual({color: "noir", mat: "mat"});
    expect(ttLook({})).toEqual({color: "noir", mat: "mat"});
    expect(ttLook({ttTheme: "bois", ttColor: "bleu", ttMat: "alu"})).toEqual({color: "bleu", mat: "alu"});   // le nouveau réglage gagne
  });

  it("noyer = bois naturel : proposé en bois seulement (en premier), ramené au noir ailleurs ; valeurs inconnues ignorées", () => {
    expect(colorsFor("bois")[0][0]).toBe("noyer");
    expect(colorsFor("laque").map(c => c[0])).not.toContain("noyer");
    expect(fixLook("noyer", "alu")).toEqual({color: "noir", mat: "alu"});
    expect(fixLook("violet", "papier")).toEqual({color: "noir", mat: "mat"});
    expect(TT_MATS.map(m => m[0])).toEqual(["mat", "laque", "bois", "alu", "acryl"]);
    expect(TT_COLORS).toHaveLength(7);
  });

  it("toutes les combinaisons donnent une encre lisible : foncée sur une platine claire, claire sur une platine sombre", () => {
    for (const [m] of TT_MATS) for (const [c] of colorsFor(m)) {
      const l = {color: c, mat: m}, v = finishVars(l), Y = luminance(surfaceOf(l).seen);
      expect(v["--tt-plinth"]).toMatch(/^rgba?\(/);
      expect(v["--tt-ink"].startsWith(Y > .3 ? "rgba(30,30,32" : "rgba(2")).toBe(true);
    }
    expect(surfaceOf({color: "argent", mat: "acryl"}).fill).toMatch(/^rgba\(.*,0\.22\)$/);   // acrylique cristal : translucide
    expect(finishVars({color: "argent", mat: "acryl"})["--tt-ink"]).toMatch(/^rgba\(244/);      // vu sur le fond sombre : encre claire
    expect(finishVars({color: "rouge", mat: "laque"})["--tt-led"]).toBe("#FFD2C2");            // voyant visible sur une platine rouge
    expect(finishVars({color: "noir", mat: "laque"})["--tt-led"]).toBe("var(--cop)");
  });

  it("sans dessin possible (pas de canvas) : pas de texture, et rien ne casse", () => {
    expect(finishThumb({color: "noyer", mat: "bois"})).toBeNull();
    expect(finishThumb({color: "noir", mat: "laque"})).toBeNull();
  });
});
