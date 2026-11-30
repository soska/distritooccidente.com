#!/bin/sh
# Genera las imágenes sociales a partir de los HTML de scripts/og (requiere Google Chrome):
#   public/og-image.jpg            1200×630  vista previa al compartir (<300 KB: límite práctico de WhatsApp)
#   public/social/facebook-portada.jpg  1640×624
#   public/social/facebook-perfil.png    720×720
set -e
cd "$(dirname "$0")/../.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p public/social
shot() { # html ancho alto salida
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size="$2,$3" --virtual-time-budget=3000 \
    --screenshot="$4" "file://$PWD/scripts/og/$1" 2>/dev/null
}
TMP="$(mktemp -d)"
jpg() { node -e "require('sharp')(process.argv[1]).jpeg({quality:88,mozjpeg:true}).toFile(process.argv[2])" "$1" "$2"; }
shot og.html 1200 630 "$TMP/og.png" && jpg "$TMP/og.png" public/og-image.jpg
shot fb-cover.html 1640 624 "$TMP/cover.png" && jpg "$TMP/cover.png" public/social/facebook-portada.jpg
shot fb-profile.html 720 720 public/social/facebook-perfil.png
