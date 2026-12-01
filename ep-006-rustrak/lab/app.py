"""一個有三個 bug 的小網店 API。Sentry SDK 只多三行：import、init、DSN。"""
import json, os
import sentry_sdk
from fastapi import FastAPI

DUMP = os.environ.get("EVENT_DUMP")  # 把 SDK 準備送出的事件另存一份給頁面看


GROUP_BY_PLACE = os.environ.get("GROUP_BY_PLACE") == "1"


def keep_copy(event, hint):
    if GROUP_BY_PLACE and "exception" in event:
        # 修法：告訴伺服器「同一種錯、同一支 API 就算同一件事」，不看訊息裡的變數
        exc = event["exception"]["values"][-1]
        event["fingerprint"] = [exc["type"], event.get("transaction", "")]
    if DUMP:
        with open(DUMP, "a") as f:
            f.write(json.dumps(event, default=str, ensure_ascii=False) + "\n")
    return event


sentry_sdk.init(
    dsn=os.environ["SENTRY_DSN"],   # ← 從 Sentry 換到 Rustrak，只改這一行的值
    release="shop-api@1.4.2",
    environment="lab",
    traces_sample_rate=0,
    before_send=keep_copy,
)

app = FastAPI()
PRICES = {"tea": 60, "cake": 90}
USERS = {1: "Jack"}


@app.get("/checkout")
def checkout(items: int = 0):
    return {"avg": 1000 / items}          # bug 1：空購物車 → 除以 0


@app.get("/users/{uid}")
def user(uid: int):
    if uid not in USERS:
        raise KeyError(f"user {uid} not found")   # bug 2：訊息裡帶著不同的 id
    return {"name": USERS[uid]}


@app.get("/price/{name}")
def price(name: str):
    return {"price": PRICES[name]}        # bug 3：沒有這個商品 → KeyError('xxx')


@app.get("/ok")
def ok():
    return {"ok": True}
