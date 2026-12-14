// Climate Home News Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://www.climatechangenews.com/2026/12/04/ipcc-agrees-2027-budget-but-leaves-key-meetings-hostage-to-report-timeline-row/",
});

const response = await fetch(`https://api.piloterr.com/v2/climatehome/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
