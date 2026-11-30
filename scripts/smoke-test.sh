#!/usr/bin/env bash
# Smoke test run after deployment. Fails (non-zero) if the app is unhealthy,
# which triggers the pipeline's automatic rollback.
set -euo pipefail

BASE_URL="${1:-http://localhost:3000}"
API_URL="${2:-http://localhost:4000}"

echo "Smoke testing frontend: $BASE_URL"
curl -fsS "$BASE_URL/health" | grep -q '"status":"ok"'

echo "Smoke testing API: $API_URL"
curl -fsS "$API_URL/health" | grep -q '"status":"ok"'

echo "Smoke test passed."
