/* le moteur du disque liquide, à part de la page (voir liquid-core.ts) */
import {liquidEngine, type Cmd} from "./liquid-core";
const run = liquidEngine(id => (self as unknown as Worker).postMessage({failed: id}));
self.onmessage = (e: MessageEvent<Cmd>) => run(e.data);
