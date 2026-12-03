# Theory Unit 04: Third-Party API Integration and TTL Caching

## Overview
Implements in-memory Time-To-Live (TTL) caching in both Python (`cache_demo.py`) and Node.js Express (`server.js`) with `X-Cache` and `X-Cache-TTL-Remaining` headers.

## How to Run
```bash
cd Theory/Unit04-ThirdParty-API-TTL-Caching
python cache_demo.py
```

## Expected Output
- First call incurs simulated upstream latency (~250ms) and caches the payload.
- Subsequent calls within TTL return immediately from cache (`< 1ms`) until TTL expires.
