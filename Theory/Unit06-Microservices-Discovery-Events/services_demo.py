import asyncio
from dataclasses import dataclass, field
from typing import Callable, Dict, List


@dataclass
class ServiceInstance:
    name: str
    url: str
    healthy: bool = True


class ServiceRegistry:
    def __init__(self):
        self._services: Dict[str, List[ServiceInstance]] = {}

    def register(self, instance: ServiceInstance):
        self._services.setdefault(instance.name, []).append(instance)

    def discover(self, name: str) -> List[ServiceInstance]:
        return [s for s in self._services.get(name, []) if s.healthy]


class AsyncEventBus:
    def __init__(self):
        self._subscribers: Dict[str, List[Callable]] = {}

    def subscribe(self, topic: str, handler: Callable):
        self._subscribers.setdefault(topic, []).append(handler)

    async def publish(self, topic: str, event: dict):
        handlers = self._subscribers.get(topic, [])
        await asyncio.gather(*(h(event) for h in handlers))


async def notification_handler(event: dict):
    await asyncio.sleep(0.05)
    print(f"[NotificationService] Sent receipt for Order #{event['order_id']} to {event['student']}")


async def analytics_handler(event: dict):
    await asyncio.sleep(0.02)
    print(f"[AnalyticsService] Recorded event {event}")


async def main():
    registry = ServiceRegistry()
    registry.register(ServiceInstance("orders", "http://orders:5001", True))
    registry.register(ServiceInstance("orders", "http://orders:5002", False))
    registry.register(ServiceInstance("notifications", "http://notify:5003", True))

    print("Healthy 'orders' instances:", registry.discover("orders"))

    bus = AsyncEventBus()
    bus.subscribe("order.created", notification_handler)
    bus.subscribe("order.created", analytics_handler)

    print("Publishing async event 'order.created'...")
    await bus.publish("order.created", {"order_id": 101, "student": "5900101", "amount": 499})


if __name__ == "__main__":
    asyncio.run(main())
