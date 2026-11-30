#!/bin/bash

# Pick a Chromium-based browser explicitly so the CLI never falls back to Firefox,
# which macOS quarantine can block.
for CANDIDATE in \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Chromium.app/Contents/MacOS/Chromium" \
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"; do
  if [ -x "$CANDIDATE" ]; then
    export EXCALIDRAW_BROWSER_PATH="$CANDIDATE"
    echo "Using browser: $CANDIDATE"
    break
  fi
done

while IFS= read -r FILE; do
  # Mirror the content/ path under public/ — e.g.
  # content/topics/single-identity/foo.excalidraw → public/topics/single-identity/foo.png
  OUT="public/${FILE#content/}"
  OUT="${OUT%.excalidraw}.png"
  mkdir -p "$(dirname "$OUT")"
  if [ -f "$OUT" ] && [ "$OUT" -nt "$FILE" ]; then
    echo "Skipping $FILE (up to date)"
    continue
  fi
  echo "Exporting $FILE → $OUT"
  pnpm dlx @excalidraw/cli render "$FILE" --out "$OUT"
done < <(find content -name "*.excalidraw")
