# TEMP DEBUG ENABLED FOR DIAGNOSIS
#!/usr/bin/env bash
set -u
REMOTE_DIR="${1:?remote dir required}"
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
sed -i 's/^APP_DEBUG=false/APP_DEBUG=true/' .env || true
chmod -R 775 storage bootstrap/cache || true
grep -q '^APP_KEY=base64:' .env && echo "APP_KEY present" || echo "WARNING APP_KEY still missing"
exit 0
