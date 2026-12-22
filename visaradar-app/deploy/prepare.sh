#!/usr/bin/env bash
set -u
REMOTE_DIR="${1:?remote dir required}"
APP="$REMOTE_DIR/visaradar-app"
cd "$APP" || exit 1
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache database
PHPBIN=""
for cand in /usr/bin/php8.2 /usr/bin/php8.3 /usr/bin/php8.4 /usr/bin/php /usr/local/bin/php; do
  if [ -x "$cand" ]; then PHPBIN="$cand"; break; fi
done
if [ -z "$PHPBIN" ]; then
  PHPBIN=$(ls /usr/bin/php8.* 2>/dev/null | sort -V | tail -1)
fi
cp -n .env.example .env || true
sed -i 's/^APP_DEBUG=true/APP_DEBUG=false/' .env || true
sed -i 's/^SESSION_DRIVER=.*/SESSION_DRIVER=file/' .env || true
touch database/database.sqlite || true
if [ -n "$PHPBIN" ]; then
  echo "Using $PHPBIN"
  "$PHPBIN" -v | head -1
  if ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
    "$PHPBIN" artisan key:generate --force
  fi
  "$PHPBIN" artisan migrate --force || echo "migrate skipped/failed (sessions=files, leads optional)"
else
  echo "WARNING no php cli found"
  ls /usr/bin/php* 2>/dev/null || true
fi
mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chmod -R 775 storage bootstrap/cache database || true
cat > "$REMOTE_DIR/visaradar/index.html" <<'HTMLEOF'
<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=index.php"><title>ویزا رادار</title></head><body><a href="index.php">ویزا رادار</a></body></html>
HTMLEOF
grep -q '^APP_KEY=base64:' .env && echo "APP_KEY present" || echo "WARNING APP_KEY missing"
exit 0
