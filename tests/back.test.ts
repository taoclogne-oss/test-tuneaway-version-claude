import {describe, it, expect, beforeEach, vi} from "vitest";
import {initBack} from "../src/app/back";

/* faux historique : on compte les entrées, et « retour » prévient l'app comme un vrai navigateur */
describe("bouton « retour »", () => {
  beforeEach(() => { document.body.innerHTML = ""; vi.useFakeTimers(); });
  it("ferme la fiche ouverte, puis revient à l'Atlas, puis laisse quitter", () => {
    const stack: unknown[] = [null]; let left = 0, view = "atlas";
    const pop = () => { if (stack.length === 1) { left++; return; } stack.pop(); window.dispatchEvent(new PopStateEvent("popstate", {state: stack[stack.length - 1]})); };
    vi.spyOn(history, "pushState").mockImplementation(s => { stack.push(s); }); vi.spyOn(history, "back").mockImplementation(pop);
    initBack({canStep: () => view !== "atlas", step: () => { view = "atlas"; }});
    const tap = () => { document.body.click(); vi.advanceTimersByTime(500); };
    tap(); expect(stack.length).toBe(1);                                  // rien d'ouvert : rien de posé
    const sheet = document.createElement("div"); sheet.id = "sheet"; sheet.className = "on"; document.body.appendChild(sheet);
    const esc = vi.fn((e: KeyboardEvent) => { if (e.key === "Escape") sheet.className = ""; }); document.addEventListener("keydown", esc);
    view = "shop"; tap(); tap(); expect(stack.length).toBe(2);            // une seule garde, même après plusieurs touchers
    pop(); expect(esc).toHaveBeenCalledTimes(1); expect(sheet.className).toBe(""); expect(view).toBe("shop"); expect(stack.length).toBe(2);
    pop(); expect(view).toBe("atlas"); expect(left).toBe(0); expect(stack.length).toBe(1);
    pop(); expect(left).toBe(1);                                          // de l'Atlas, on quitte
    /* fiche refermée à la main : un seul appui suffit pour quitter */
    sheet.className = "on"; tap(); expect(stack.length).toBe(2); sheet.className = ""; pop(); expect(left).toBe(2);
    document.removeEventListener("keydown", esc);
  });
});
