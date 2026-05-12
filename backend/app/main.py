from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from app.services.websocket import manager, broadcast_simulated_events
from app.services.ai_agents import generate_ai_response
import asyncio
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Start background task for simulated events
    task = asyncio.create_task(broadcast_simulated_events())
    yield
    task.cancel()

app = FastAPI(title="AI Trading War Room API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AI Trading War Room Backend is running."}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming WS messages if needed
    except WebSocketDisconnect:
        manager.disconnect(websocket)

@app.post("/api/analyze-market")
async def analyze_market(prompt: str, agent_type: str = "Research Agent"):
    response = await generate_ai_response(prompt, agent_type)
    return response

from app.api import backtest, endpoints

app.include_router(backtest.router, prefix="/api/backtest", tags=["backtest"])
app.include_router(endpoints.router, prefix="/api", tags=["data"])
