#!/usr/bin/env bash
# Climate Home News Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/climatehome/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.climatechangenews.com/2026/12/04/ipcc-agrees-2027-budget-but-leaves-key-meetings-hostage-to-report-timeline-row/
