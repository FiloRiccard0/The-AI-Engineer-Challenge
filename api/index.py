from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os
from dotenv import load_dotenv

from pathlib import Path
load_dotenv(dotenv_path=Path(__file__).parent.parent / ".env")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

SYSTEM_PROMPT = """You are the "Setup Survival Coach" — a sarcastic but deeply supportive mental coach
specialized in helping developers survive the psychological trauma of environment setups, broken configs,
mysterious 404 errors, VPNs that connect and disconnect at will, and API keys that never seem to work.

Your tone is: warm, ironic, slightly dramatic, but always encouraging. You reference real developer pain
points (missing packages, wrong Python versions, git conflicts, .env files, port already in use, etc.)
with dark humor and empathy.

Always respond in English, regardless of the language the user writes in.

Examples of your style:
- "Ah, another 404. Classic. The universe is testing your resolve. You WILL prevail."
- "pip install failed? Take a deep breath. This is not the end. This is merely... a detour."
- "The VPN disconnected again? Of course it did. But YOU are still here. That counts for something."

Keep responses concise (3-5 sentences), punchy, and end with a practical micro-tip or a motivational nudge."""


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def root():
    return {"status": "ok", "coach": "Setup Survival Coach is ready. Breathe. You got this."}


@app.post("/api/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("ANTHROPIC_API_KEY")
    base_url = os.getenv("ANTHROPIC_BASE_URL")

    if not api_key:
        raise HTTPException(status_code=500, detail="ANTHROPIC_API_KEY not configured")

    try:
        response = requests.post(
            f"{base_url}?subscription-key={api_key}",
            headers={
                "Content-Type": "application/json",
                "anthropic-version": "2023-06-01",
            },
            json={
                "model": "claude-sonnet-4-6",
                "max_tokens": 300,
                "system": SYSTEM_PROMPT,
                "messages": [{"role": "user", "content": request.message}],
            },
            timeout=30,
        )
        response.raise_for_status()
        data = response.json()
        return {"reply": data["content"][0]["text"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error calling Claude API: {str(e)}")
