#!/bin/sh
# Cache-bust shared assets after changing them (Cloudflare caches /assets for hours).
V=$(date +%Y%m%d%H%M)
grep -rlE 'assets/[a-z-]+\.(js|css)' --include=*.html . | while read f; do sed -i '' -E "s#(assets/[a-z-]+\.(js|css))(\?v=[0-9]+)?\"#\1?v=$V\"#g" "$f"; done
echo "assets versioned: $V"
