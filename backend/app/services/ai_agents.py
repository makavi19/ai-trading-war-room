import google.generativeai as genai
from app.core.config import settings
import json
import random

if settings.gemini_api_key:
    genai.configure(api_key=settings.gemini_api_key)

async def generate_ai_response(prompt: str, agent_type: str) -> dict:
    if settings.gemini_api_key:
        try:
            model = genai.GenerativeModel('gemini-pro')
            response = model.generate_content(prompt)
            # In a real app we'd parse structured JSON from Gemini.
            # For this demo, if it's text we wrap it.
            return {"response": response.text, "status": "success", "agent": agent_type}
        except Exception as e:
            return _mock_response(prompt, agent_type, str(e))
    else:
        return _mock_response(prompt, agent_type)

def _mock_response(prompt: str, agent_type: str, error: str = None) -> dict:
    mocks = {
        "Research Agent": "Market shows strong bullish divergence on the 4H chart. Key resistance at $65,000.",
        "Risk Agent": "Recommend reducing exposure by 10% ahead of CPI data release. Max drawdown risk is currently 4%.",
        "News Agent": "Overall sentiment is slightly positive following tech earnings, but macroeconomic fears linger.",
        "Execution Agent": "Simulated limit buy order placed at support level. Slippage estimated at 0.05%."
    }
    msg = mocks.get(agent_type, "Agent analyzed the data successfully.")
    if error:
        msg = f"[Fallback due to AI error: {error}] {msg}"

    return {
        "response": msg,
        "confidence": round(random.uniform(70.0, 95.0), 2),
        "status": "success",
        "agent": agent_type,
        "mocked": True
    }
