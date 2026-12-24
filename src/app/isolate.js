/* TEST 2 : DONNÉES À PART. Injecté tout en haut de index.html (vite.config.ts), avant tout le reste.
   Cette version partage son adresse (taoclogne-oss.github.io) avec l'ancien site /vinyle/ : le navigateur leur donne la même mémoire.
   Ici, chaque clé est rangée sous « t2: » : la vraie app (ph17:…, ph17auth:…) n'est ni lue, ni changée, ni effacée.
   Place limitée à 1,2 million de caractères : cette version ne peut pas remplir la mémoire de la vraie app.
   Quand c'est plein, les copies de recherche partent d'abord ; jamais tes données (ph17:…). */
(function () {
  var P = "t2:", MAX = 1200000, S = window.Storage && Storage.prototype, W = window;
  if (!S || S.__t2) return;
  var get = S.getItem, set = S.setItem, del = S.removeItem, key = S.key, len = Object.getOwnPropertyDescriptor(S, "length").get;
  function mine(st) { var o = [], n = len.call(st); for (var i = 0; i < n; i++) { var k = key.call(st, i); if (k !== null && k.indexOf(P) === 0) o.push(k); } return o; }
  function size(st, ks) { var n = 0; for (var i = 0; i < ks.length; i++) n += ks[i].length + (get.call(st, ks[i]) || "").length; return n; }
  var used = new WeakMap();
  function total(st) { if (!used.has(st)) used.set(st, size(st, mine(st))); return used.get(st); }
  function drop(st, k) { var v = get.call(st, k); if (v === null) return; used.set(st, total(st) - k.length - v.length); del.call(st, k); }
  /* fait de la place en jetant des copies de recherche (jamais ph17: / ph17auth:), un quart à la fois */
  function room(st) {
    var c = mine(st).filter(function (k) { return !/^t2:ph17(auth)?:/.test(k); });
    c.slice(0, Math.max(1, Math.ceil(c.length / 4))).forEach(function (k) { drop(st, k); });
    return c.length > 0;
  }
  S.getItem = function (k) { return get.call(this, P + k); };
  S.removeItem = function (k) { drop(this, P + k); };
  S.setItem = function (k, v) {
    k = P + k; v = String(v);
    var old = get.call(this, k), add = v.length - (old === null ? -k.length : old.length);
    while (total(this) + add > MAX) { if (!room(this)) throw new DOMException("Test 2 : mémoire pleine", "QuotaExceededError"); old = get.call(this, k); add = v.length - (old === null ? -k.length : old.length); }
    for (;;) { try { set.call(this, k, v); break; } catch (e) { if (!room(this)) throw e; old = get.call(this, k); add = v.length - (old === null ? -k.length : old.length); } }
    used.set(this, total(this) + add);
  };
  S.clear = function () { var t = this; mine(t).forEach(function (k) { drop(t, k); }); };
  S.key = function (i) { var k = mine(this)[i]; return k === undefined ? null : k.slice(P.length); };
  Object.defineProperty(S, "length", {configurable: true, get: function () { return mine(this).length; }});
  S.__t2 = true; W.__TEST2 = true;
})();
