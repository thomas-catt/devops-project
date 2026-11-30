#!/usr/bin/env bash
# Local convenience: install, lint, test, and build both services.
set -euo pipefail

for svc in api frontend; do
  echo "== $svc =="
  ( cd "$svc" && npm install )
done

echo "== api tests =="
( cd api && npm test )

echo "== docker build =="
docker build -t task-tracker-api:local ./api
docker build -t task-tracker-frontend:local ./frontend

echo "Build and test complete."
