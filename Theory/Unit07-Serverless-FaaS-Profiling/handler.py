import json
import time

COLD_START = True


def lambda_handler(event: dict, context: dict | None = None) -> dict:
    """AWS Lambda-compatible serverless HTTP handler."""
    global COLD_START
    is_cold = COLD_START
    if COLD_START:
        time.sleep(0.08)  # Simulate runtime/dependency initialization on cold start
        COLD_START = False

    name = (event.get("queryStringParameters") or {}).get("name", "UPES Student")
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({
            "message": f"Hello, {name}!",
            "invocation": "cold_start" if is_cold else "warm_container"
        })
    }


if __name__ == "__main__":
    print("Call 1:", lambda_handler({"queryStringParameters": {"name": "Aarav"}}))
    print("Call 2:", lambda_handler({"queryStringParameters": {"name": "Meera"}}))
