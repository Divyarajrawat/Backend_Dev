# Theory Unit 06: Microservices Service Discovery and Async Events

## Overview
Implements an in-process health-aware `ServiceRegistry` and `AsyncEventBus` in Python `asyncio` (`services_demo.py`), decoupling Order production from Notification and Analytics consumers.

## How to Run
```bash
cd Theory/Unit06-Microservices-Discovery-Events
python services_demo.py
```

## Expected Output
- Filters out unhealthy service instances during `discover("orders")`.
- Concurrently dispatches `order.created` events to both `notification_handler` and `analytics_handler`.
