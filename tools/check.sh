#!/usr/bin/env bash
# Toutes les vérifications en même temps (types, tests, fabrication) ; ne montre que ce qui ne va pas.
export PATH="$PATH:/c/Program Files/nodejs"; cd "$(dirname "$0")/.." || exit 1; T=$(mktemp -d)
(npx tsc --noEmit >"$T/tsc" 2>&1; echo $? >"$T/a") & (npx vitest run >"$T/vt" 2>&1; echo $? >"$T/b") & (npx vite build >"$T/vb" 2>&1; echo $? >"$T/c") & wait
[ "$(cat "$T/a")" = 0 ] || cat "$T/tsc"; [ "$(cat "$T/b")" = 0 ] || grep -v "^ *at " "$T/vt" | tail -60; [ "$(cat "$T/c")" = 0 ] || tail -30 "$T/vb"
grep -E "^ +Tests " "$T/vt"; grep -E "assets/index-.*js" "$T/vb"; echo "tsc $(cat "$T/a") · vitest $(cat "$T/b") · build $(cat "$T/c")"; [ "$(cat "$T/a")$(cat "$T/b")$(cat "$T/c")" = 000 ]
