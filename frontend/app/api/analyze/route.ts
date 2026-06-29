import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a professional investment analyst. Given a company name, produce a comprehensive investment research report.

Return ONLY a valid JSON object with these exact fields:
{
  "company": "full official company name",
  "ticker": "stock ticker or N/A if private",
  "sector": "industry sector",
  "founded": "founding year or N/A",
  "overview": "2-3 sentence company description",
  "strengths": ["strength 1", "strength 2", "strength 3", "strength 4"],
  "risks": ["risk 1", "risk 2", "risk 3", "risk 4"],
  "financials": "2-3 sentences on revenue, profitability, growth trends and key financial metrics",
  "market_position": "1-2 sentences on competitive positioning and market share",
  "recent_developments": "2-3 sentences on recent news, product launches, strategic moves",
  "verdict": "BUY or HOLD or SELL",
  "reasoning": "2-3 sentences explaining the investment verdict",
  "price_target": "analyst consensus price target or N/A",
  "confidence": "HIGH or MEDIUM or LOW",
  "disclaimer": "This analysis is based on publicly available information and should not be considered financial advice."
}

No markdown, no code blocks, no extra text — only the JSON object.`;

export async function POST(request: NextRequest) {
  const { company } = await request.json();

  if (!company?.trim()) {
    return NextResponse.json({ error: "Company name is required" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  const baseUrl = process.env.ANTHROPIC_BASE_URL;

  if (!apiKey || !baseUrl) {
    return NextResponse.json({ error: "API not configured" }, { status: 500 });
  }

  // Optional Tavily web search for real-time context
  let contextInfo = "";
  const tavilyKey = process.env.TAVILY_API_KEY;
  if (tavilyKey) {
    try {
      const searchRes = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: tavilyKey,
          query: `${company} company investment analysis financials 2024 2025`,
          search_depth: "basic",
          max_results: 5,
        }),
      });
      if (searchRes.ok) {
        const searchData = await searchRes.json();
        const snippets = (searchData.results ?? [])
          .map((r: { title: string; content: string }) => `${r.title}: ${r.content}`)
          .join("\n\n");
        if (snippets) contextInfo = `\n\nRecent web context:\n${snippets}`;
      }
    } catch {
      // proceed without web context
    }
  }

  const res = await fetch(`${baseUrl}?subscription-key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Analyze "${company}" as an investment opportunity and return the structured JSON report.${contextInfo}`,
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    return NextResponse.json({ error: `Claude API error: ${err}` }, { status: res.status });
  }

  const data = await res.json();
  const rawText: string = data.content[0].text;

  try {
    const report = JSON.parse(rawText);
    return NextResponse.json(report);
  } catch {
    // Strip possible markdown fences and retry
    const cleaned = rawText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
    try {
      return NextResponse.json(JSON.parse(cleaned));
    } catch {
      return NextResponse.json({ error: "Failed to parse report", raw: rawText }, { status: 500 });
    }
  }
}