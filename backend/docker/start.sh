#!/bin/sh
set -eu

PORT="${PORT:-10000}"
sed -i "s/LISTEN_PORT/${PORT}/g" /etc/nginx/conf.d/default.conf

if [ -n "${APP_KEY:-}" ] && [ "${APP_KEY#base64:}" = "${APP_KEY}" ]; then
  export APP_KEY="base64:${APP_KEY}"
fi

export APP_URL="${APP_URL:-${RENDER_EXTERNAL_URL:-http://localhost}}"
export LOG_CHANNEL="${LOG_CHANNEL:-stderr}"

mkdir -p storage/framework/cache/data storage/framework/sessions storage/framework/views \
  storage/logs storage/app/public storage/app/private bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

php artisan storage:link --force

i=1
while [ "$i" -le 30 ]; do
  if php artisan migrate --force; then
    php artisan db:seed --class=ProductionSeeder --force
    break
  fi
  echo "MySQL pas encore prêt, nouvel essai ($i/30)…"
  i=$((i + 1))
  sleep 2
done

php artisan config:cache
php artisan route:cache

php-fpm -D
exec nginx -g "daemon off;"
