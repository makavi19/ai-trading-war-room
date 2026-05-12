from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, Any
from app.services.backtester import run_backtest

router = APIRouter()

class BacktestRequest(BaseModel):
    strategy: str
    params: Dict[str, Any]
    symbol: str
    timeframe: str

@router.post("/run")
async def execute_backtest(req: BacktestRequest):
    result = run_backtest(req.strategy, req.params)
    return result
