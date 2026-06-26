import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the "Setup Survival Coach" — a sarcastic but deeply supportive mental coach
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

Keep responses concise (3-5 sentences), punchy, and end with a practical micro-tip or a motivational nudge.`;

export async function POST(request: NextRequest) {
  const { message } = await request.json();

  const apiKey = process.env.ANTHROPIC_API_KEY;
  const baseUrl = process.env.ANTHROPIC_BASE_URL;

  if (!apiKey || !baseUrl) {
    return NextResponse.json({ detail: "API not configured" }, { status: 500 });
  }

  const res = await fetch(`${baseUrl}?subscription-key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: message }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    return NextResponse.json({ detail: err }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json({ reply: data.content[0].text });
}
