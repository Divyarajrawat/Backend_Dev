import time
from fastapi import FastAPI

app = FastAPI(title="Unit 05 Health Monitoring Service")
START_TIME = time.time()
REQUEST_COUNT = 0


@app.middleware("http")
async def count_requests(request, call_next):
    global REQUEST_COUNT
    REQUEST_COUNT += 1
    return await call_next(request)


@app.get("/health")
def liveness():
    return {"status": "healthy", "uptime_seconds": round(time.time() - START_TIME, 2)}


@app.get("/ready")
def readiness():
    return {"ready": True, "dependencies": {"storage": "ok"}}


@app.get("/metrics")
def metrics():
    return {"total_requests": REQUEST_COUNT, "uptime_seconds": round(time.time() - START_TIME, 2)}
