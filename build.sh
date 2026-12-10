#!/usr/bin/env bash
# Checks the extension and writes dist/viewed-marker-<version>.zip.
#   ./build.sh           check + zip
#   ./build.sh release   also tag v<version> and create a GitHub release with the zip
set -euo pipefail
cd "$(dirname "$0")"

version=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' manifest.json)
[ -n "$version" ] || { echo "no version in manifest.json" >&2; exit 1; }

# The manifest must parse, and every file it names must exist.
node -e '
  const fs = require("fs");
  const m = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
  const files = [
    ...m.content_scripts.flatMap((c) => [...(c.js || []), ...(c.css || [])]),
    m.action.default_popup,
    ...Object.values(m.icons),
    ...Object.values(m.action.default_icon),
  ];
  const missing = files.filter((f) => !fs.existsSync(f));
  if (missing.length) { console.error("missing files: " + missing.join(", ")); process.exit(1); }
'
node --check content.js
node --check popup.js

chrome_store="https://chromewebstore.google.com/detail/viewed-marker/ibakfebicgfaibgmfjcdmmjbcignodjj"
whale_store="https://store.whale.naver.com/detail/bpapdopeeonajpbkcmaadgfkhihijcol"

mkdir -p dist
zip="dist/viewed-marker-$version.zip"
rm -f "$zip"
zip -q -r "$zip" manifest.json content.js content.css popup.html popup.js icons
echo "built $zip"

if [ "${1:-}" = "release" ]; then
  # The store links go above the generated notes.
  notes="Install: [Chrome Web Store]($chrome_store) · [Whale Store]($whale_store)"
  gh release create "v$version" "$zip" --title "v$version" --notes "$notes" --generate-notes --target "$(git rev-parse HEAD)"
fi
