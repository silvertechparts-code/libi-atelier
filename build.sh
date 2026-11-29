#!/bin/bash
# Builds dist/index.html (Claude artifact page) and hosted/index.html (free static host PWA) from src/
cd "$(dirname "$0")"
head() { cat <<'H'
<title>Libi Atelier</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="theme-color" content="#c94d76">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Chettan+2:wght@400;600;700;800&family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,600;1,6..96,500&family=DM+Serif+Display&family=Manrope:wght@400;600;700;800&display=swap">
H
}
body() { cat <<'B'
<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
<div id="app"></div>
<nav id="dock" class="dock glass" aria-label="Main"></nav>
B
}
{ head; printf '<style>\n'; cat src/style.css; printf '</style>\n'; body; printf '<script>\n'; cat src/1-core.js src/2-views.js src/3-studio.js src/4-app.js src/5-extras.js src/6-money.js src/7-install.js src/8-daily.js src/9-pro.js src/10-biz.js src/11-brand.js; printf '</script>\n'; } > dist/index.html
{ printf '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="icon" type="image/png" sizes="192x192" href="icon-192.png"><link rel="apple-touch-icon" href="apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Libi Atelier"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'; head; printf '<style>\n'; cat src/style.css; printf '</style></head><body>\n'; body; printf '<script>\n'; cat src/1-core.js src/2-views.js src/3-studio.js src/4-app.js src/5-extras.js src/6-money.js src/7-install.js src/8-daily.js src/9-pro.js src/10-biz.js src/11-brand.js; printf '</script></body></html>\n'; } > index.html
echo built
