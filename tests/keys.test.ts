import {describe, it, expect, vi} from "vitest";
import {initKeys} from "../src/app/keys";
describe("clavier", () => {
  it("espace et flèches, mais jamais pendant une saisie ni sous une fiche", () => {
    let view = "shop"; const k = {has: () => true, view: () => view, toggle: vi.fn(), next: vi.fn(), prev: vi.fn()}; initKeys(k);
    document.body.innerHTML = '<div id="sheet"></div><input>';
    const press = (key: string, on: Element = document.body) => on.dispatchEvent(new KeyboardEvent("keydown", {key, bubbles: true, cancelable: true}));
    press(" "); expect(k.toggle).toHaveBeenCalledTimes(1);
    press(" ", document.querySelector("input")!); expect(k.toggle).toHaveBeenCalledTimes(1);
    press("ArrowRight"); expect(k.next).not.toHaveBeenCalled();
    view = "deck"; press("ArrowRight"); press("ArrowLeft"); expect(k.next).toHaveBeenCalledTimes(1); expect(k.prev).toHaveBeenCalledTimes(1);
    document.getElementById("sheet")!.className = "on"; press(" "); expect(k.toggle).toHaveBeenCalledTimes(1);
  });
});
