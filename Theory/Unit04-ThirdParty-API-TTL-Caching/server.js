const express = require("express");
const app = express();
const PORT = process.env.PORT || 4004;

const TTL_MS = 10_000;
const cache = new Map();

async function fetchMockUpstream(city) {
  await new Promise((r) => setTimeout(r, 250));
  return { city, tempC: 24, condition: "Partly Cloudy", fetchedAt: new Date().toISOString() };
}

app.get("/api/weather/:city", async (req, res) => {
  const key = req.params.city.toLowerCase();
  const entry = cache.get(key);
  if (entry && entry.expiresAt > Date.now()) {
    res.set("X-Cache", "HIT");
    res.set("X-Cache-TTL-Remaining", String(Math.ceil((entry.expiresAt - Date.now()) / 1000)));
    return res.json(entry.data);
  }
  const data = await fetchMockUpstream(req.params.city);
  cache.set(key, { data, expiresAt: Date.now() + TTL_MS });
  res.set("X-Cache", "MISS");
  res.set("X-Cache-TTL-Remaining", String(TTL_MS / 1000));
  res.json(data);
});

app.listen(PORT, () => console.log(`Unit 04 TTL Cache API on http://localhost:${PORT}`));
