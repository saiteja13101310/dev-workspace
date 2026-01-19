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

echo "Checking health..."
sleep 5
curl -f http://localhost:3000/health && echo "\nDeployment OK!" || echo "\nHealth check failed!"
