from fastapi import WebSocket
from typing import List
import json
import asyncio
import random
from datetime import datetime

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_text(json.dumps(message))
            except:
                pass # Connection closed

manager = ConnectionManager()

async def broadcast_simulated_events():
    """Background task to simulate real-time AI Hedge Fund events"""
    agents = ["Research Agent", "Risk Agent", "News Agent", "Execution Agent", "Backtest Agent"]
    tasks = ["Analyzing trend", "Calculating position sizing", "Summarizing news", "Placing mock order", "Running SMA strategy"]

    while True:
        await asyncio.sleep(random.randint(2, 5))

        event_type = random.choice(["agent_log", "market_update", "signal", "notification"])

        if event_type == "agent_log":
            agent = random.choice(agents)
            msg = {
                "type": "agent_log",
                "data": {
                    "id": str(random.randint(1000, 9999)),
                    "agent_name": agent,
                    "task": random.choice(tasks),
                    "status": "completed",
                    "memory_usage": f"{random.randint(50, 256)}MB",
                    "token_usage": random.randint(100, 1000),
                    "message": f"Processed batch data successfully.",
                    "created_at": datetime.now().isoformat()
                }
            }
        elif event_type == "market_update":
            msg = {
                "type": "market_update",
                "data": {
                    "symbol": random.choice(["BTC/USD", "ETH/USD", "SOL/USD"]),
                    "price": round(random.uniform(100, 60000), 2),
                    "change": round(random.uniform(-5, 5), 2),
                    "timestamp": datetime.now().isoformat()
                }
            }
        elif event_type == "signal":
            msg = {
                "type": "signal",
                "data": {
                    "symbol": random.choice(["BTC/USD", "ETH/USD", "SOL/USD"]),
                    "direction": random.choice(["bullish", "bearish"]),
                    "confidence": round(random.uniform(60, 99), 2),
                    "reasoning": "AI detected momentum divergence.",
                    "timestamp": datetime.now().isoformat()
                }
            }
        else:
            msg = {
                "type": "notification",
                "data": {
                    "title": "System Update",
                    "message": "AI agents realigned portfolios based on new risk metrics.",
                    "timestamp": datetime.now().isoformat()
                }
            }

        await manager.broadcast(msg)
