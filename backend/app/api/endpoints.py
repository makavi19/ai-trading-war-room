from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime
import random
from app.core.database import supabase_client

router = APIRouter()

@router.get("/market-data")
def get_market_data():
    return {
        "BTC/USD": {"price": round(random.uniform(50000, 70000), 2), "change": 2.5},
        "ETH/USD": {"price": round(random.uniform(2000, 4000), 2), "change": -1.2}
    }

@router.get("/signals")
def get_signals():
    if supabase_client:
        try:
            res = supabase_client.table('signals').select('*').execute()
            if res.data: return res.data
        except Exception:
            pass
    return [
        {"symbol": "BTC/USD", "direction": "bullish", "confidence": 85.5, "entry": 62000, "stop_loss": 60000, "take_profit": 66000, "reasoning": "Strong support bounce."}
    ]

@router.get("/agents")
def get_agents():
    return [
        {"name": "Research Agent", "status": "idle", "memory_usage": "128MB", "token_usage": 1500}
    ]

@router.get("/logs")
def get_logs():
    if supabase_client:
        try:
            res = supabase_client.table('agent_logs').select('*').order('created_at', desc=True).limit(20).execute()
            if res.data: return res.data
        except Exception:
            pass
    return [
        {"type": "system", "message": "System initialized successfully", "created_at": datetime.now().isoformat()}
    ]

@router.get("/portfolio")
def get_portfolio():
    if supabase_client:
        try:
            res = supabase_client.table('portfolio').select('*').limit(1).execute()
            if res.data: return res.data[0]
        except Exception:
            pass
    return {
        "total_value": 1000000.0,
        "daily_pnl": 4500.5,
        "total_pnl": 125000.0,
        "win_rate": 62.5
    }

@router.get("/performance")
def get_performance():
    return {"sharpe": 1.8, "drawdown": 12.4, "profit_factor": 1.5}

@router.get("/news")
def get_news():
    if supabase_client:
        try:
            res = supabase_client.table('news_sentiment').select('*').execute()
            if res.data: return res.data
        except Exception:
            pass
    return [
        {"title": "Fed rate pause", "sentiment": "positive", "source": "Bloomberg"}
    ]

@router.post("/agent-task")
def run_agent_task(task: dict):
    return {"status": "success", "agent": task.get("agent"), "result": "Task completed (mocked)"}
