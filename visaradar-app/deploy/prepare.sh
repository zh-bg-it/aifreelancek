#!/usr/bin/env bash
set -u
REMOTE_DIR=$(cd "${1:?remote dir required}" && pwd)
APP="$REMOTE_DIR/visaradar-app"
cd "$APP" || exit 1
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
if ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
  cp -n .env.example .env
  sed -i 's/^APP_DEBUG=true/APP_DEBUG=false/' .env
  PHPBIN=""
  for cand in /usr/bin/php8.2 /usr/bin/php8.3 /usr/bin/php8.4 /usr/bin/php /usr/local/bin/php; do
    if [ -x "$cand" ]; then PHPBIN="$cand"; break; fi
  done
  if [ -z "$PHPBIN" ]; then
    PHPBIN=$(ls /usr/bin/php8.* 2>/dev/null | sort -V | tail -1)
  fi
  if [ -n "$PHPBIN" ]; then
    echo "Using $PHPBIN for key:generate"
    "$PHPBIN" -v | head -1
    "$PHPBIN" artisan key:generate --force
  else
    echo "WARNING no php cli found"
    ls /usr/bin/php* 2>/dev/null || true
  fi
fi
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chmod -R 775 storage bootstrap/cache || true
grep -q '^APP_KEY=base64:' .env && echo "APP_KEY present" || echo "WARNING APP_KEY still missing"

# Clean-URL shims: the host nginx does not route /visaradar/ or
# /visaradar/opportunities/{slug}/ to index.php, so static redirect pages
# are generated for the landing page and every opportunity article.
# This also writes visaradar/sitemap.xml with the clean URLs.
VR_DIR="$REMOTE_DIR/visaradar"
mkdir -p "$VR_DIR/opportunities"
cat > "$VR_DIR/index.html" << 'HTML'
<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<title>ویزا رادار | فرصت های ویزا برای ایرانی ها</title>
<link rel="canonical" href="https://aifreelancekit.com/visaradar/">
<meta http-equiv="refresh" content="0;url=index.php">
<script>location.replace('index.php' + location.hash);</script>
</head><body><a href="index.php">ویزا رادار</a></body></html>
HTML
SITEMAP="$VR_DIR/sitemap.xml"
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  echo '<url><loc>https://aifreelancekit.com/visaradar/</loc></url>'
} > "$SITEMAP"
for slug in $(grep -o "'slug' => '[^']*'" "$APP/app/Data/Opportunities.php" | sed "s/'slug' => '//;s/'//"); do
  mkdir -p "$VR_DIR/opportunities/$slug"
  cat > "$VR_DIR/opportunities/$slug/index.html" << HTML
<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<title>ویزا رادار</title>
<link rel="canonical" href="https://aifreelancekit.com/visaradar/opportunities/$slug/">
<meta http-equiv="refresh" content="0;url=../../index.php?path=opportunities/$slug">
<script>location.replace('../../index.php?path=opportunities/$slug');</script>
</head><body><a href="../../index.php?path=opportunities/$slug">ادامه مقاله</a></body></html>
HTML
  echo "<url><loc>https://aifreelancekit.com/visaradar/opportunities/$slug/</loc></url>" >> "$SITEMAP"
done
echo '</urlset>' >> "$SITEMAP"
echo "VisaRadar clean-URL shims and sitemap written"
exit 0
