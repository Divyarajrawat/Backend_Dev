# Theory Unit 07: Serverless FaaS and Performance Profiling

## Overview
Demonstrates an AWS Lambda-style FaaS handler (`handler.py`) contrasting cold-start vs warm execution, paired with `profiler.py` using Python `cProfile` and `time.perf_counter` to optimize an `O(N*M)` scan into an `O(M)` hash-set lookup.

## How to Run
```bash
cd Theory/Unit07-Serverless-FaaS-Profiling
python handler.py
python profiler.py
```

## Expected Output
- `handler.py`: Call 1 reports `cold_start`; Call 2 reports `warm_container`.
- `profiler.py`: Reports substantial speedup from switching linear scans to `set` membership and prints `cProfile` top functions.
