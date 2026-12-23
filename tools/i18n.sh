#!/usr/bin/env bash
# Liste seulement les textes sans traduction, ou en trop (2 s).
export PATH="$PATH:/c/Program Files/nodejs"; cd "$(dirname "$0")/.." || exit 1
npx vitest run tests/i18n.test.ts 2>&1 | grep -E '^\+ +"|^ +Tests|×|Error:' 
