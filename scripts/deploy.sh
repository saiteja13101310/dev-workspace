#!/bin/bash
set -e

ENV=${1:-production}
echo "Deploying to $ENV..."

git pull origin main
npm ci --only=production
npm run migrate

if command -v pm2 &> /dev/null; then
  pm2 reload ecosystem.config.js --env $ENV
elif systemctl is-active --quiet devworkspace; then
  systemctl restart devworkspace
else
  echo "Starting directly..."
  nohup npm start &
fi

echo "Deployment complete!"
