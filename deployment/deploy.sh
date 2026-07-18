#!/usr/bin/env bash
set -euo pipefail

repo=/home/ubuntu/wang-miao-personal-site
webroot=/var/www/html
branch=main
timestamp=$(date +%Y%m%d-%H%M%S)

cd "$repo"
git fetch origin "$branch"
git checkout "$branch"
git pull --ff-only origin "$branch"

npm ci
npm run build
test -f dist/index.html

sudo tar -czf "/home/ubuntu/www-html-$timestamp.tar.gz" -C /var/www html
sudo find "$webroot" -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +
sudo cp -a dist/. "$webroot/"
sudo chown -R root:root "$webroot"
sudo find "$webroot" -type d -exec chmod 755 {} +
sudo find "$webroot" -type f -exec chmod 644 {} +

sudo nginx -t
sudo systemctl reload nginx

curl -fsS -o /dev/null -H 'Host: wangmiaoonline.top' https://127.0.0.1/ -k
echo "Deployment completed: $(git rev-parse --short HEAD)"
echo "Backup: /home/ubuntu/www-html-$timestamp.tar.gz"
