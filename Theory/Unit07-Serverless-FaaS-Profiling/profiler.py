import cProfile
import io
import pstats
import time


def slow_lookup(items, targets):
    """O(N * M) linear scan anti-pattern."""
    found = []
    for t in targets:
        if t in items:
            found.append(t)
    return found


def fast_lookup(items_set, targets):
    """O(M) hash-set lookup optimization."""
    return [t for t in targets if t in items_set]


def profile_workloads():
    items = list(range(20000))
    items_set = set(items)
    targets = list(range(15000, 18000))

    profiler = cProfile.Profile()
    profiler.enable()
    t0 = time.perf_counter()
    slow_lookup(items, targets)
    slow_ms = (time.perf_counter() - t0) * 1000

    t1 = time.perf_counter()
    fast_lookup(items_set, targets)
    fast_ms = (time.perf_counter() - t1) * 1000
    profiler.disable()

    stream = io.StringIO()
    pstats.Stats(profiler, stream=stream).sort_stats("tottime").print_stats(6)
    print(f"Slow O(N*M) lookup: {slow_ms:.3f} ms")
    print(f"Fast O(M) set lookup: {fast_ms:.3f} ms (speedup: {slow_ms / max(fast_ms, 0.001):.1f}x)")
    print(stream.getvalue())


if __name__ == "__main__":
    profile_workloads()
