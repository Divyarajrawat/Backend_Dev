import time
from typing import Any, Dict, Optional, Tuple


class TTLCache:
    def __init__(self, ttl_seconds: int = 10):
        self.ttl = ttl_seconds
        self._store: Dict[str, Tuple[Any, float]] = {}

    def get(self, key: str) -> Optional[Tuple[Any, float]]:
        entry = self._store.get(key)
        if not entry:
            return None
        value, expires_at = entry
        remaining = expires_at - time.monotonic()
        if remaining <= 0:
            del self._store[key]
            return None
        return value, remaining

    def set(self, key: str, value: Any) -> None:
        self._store[key] = (value, time.monotonic() + self.ttl)


def fetch_upstream_weather(city: str) -> dict:
    time.sleep(0.25)  # Simulates 250ms third-party API latency
    return {"city": city, "temp_c": 22.5, "condition": "Clear"}


def main():
    cache = TTLCache(ttl_seconds=3)
    for step in range(1, 5):
        t0 = time.perf_counter()
        hit = cache.get("Dehradun")
        if hit:
            val, rem = hit
            status = f"HIT (ttl={rem:.2f}s)"
        else:
            val = fetch_upstream_weather("Dehradun")
            cache.set("Dehradun", val)
            status = "MISS -> fetched upstream"
        ms = (time.perf_counter() - t0) * 1000
        print(f"Req #{step}: {status} | {ms:.2f} ms | {val}")
        if step == 3:
            print("Sleeping 3.1s for TTL expiry...")
            time.sleep(3.1)


if __name__ == "__main__":
    main()
