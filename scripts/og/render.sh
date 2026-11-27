#!/bin/sh
# Genera public/og-image.jpg a partir de scripts/og/og.html (requiere Google Chrome).
# El JPEG pesa <300 KB, el límite práctico de WhatsApp para vistas previas.
set -e
cd "$(dirname "$0")/../.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)/og.png"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$TMP" "file://$PWD/scripts/og/og.html" 2>/dev/null
node -e "require('sharp')(process.argv[1]).jpeg({quality:84,mozjpeg:true}).toFile(process.argv[2])" "$TMP" public/og-image.jpg
