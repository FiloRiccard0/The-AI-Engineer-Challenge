"use client";

import { useState } from "react";

type Report = {
  company: string;
  ticker: string;
  sector: string;
  founded: string;
  overview: string;
  strengths: string[];
  risks: string[];
  financials: string;
  market_position: string;
  recent_developments: string;
  verdict: "BUY" | "HOLD" | "SELL";
  reasoning: string;
  price_target: string;
  confidence: "HIGH" | "MEDIUM" | "LOW";
  disclaimer: string;
  error?: string;
  raw?: string;
};

const VERDICT_STYLES = {
  BUY: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  HOLD: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  SELL: "bg-red-500/20 text-red-400 border-red-500/40",
};

const CONFIDENCE_STYLES = {
  HIGH: "text-emerald-400",
  MEDIUM: "text-amber-400",
  LOW: "text-red-400",
};

const EXAMPLE_COMPANIES = ["Apple", "Tesla", "NVIDIA", "Ferrari", "Spotify"];

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");

  async function analyze(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCompany(trimmed);
    setLoading(true);
    setReport(null);
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: trimmed }),
      });
      const data: Report = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setReport(data);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-4 py-10 font-sans">
      {/* Header */}
      <div className="w-full max-w-3xl mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-full px-4 py-1 text-xs text-gray-400 mb-4 tracking-widest uppercase">
          AI Investment Research
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight mb-2">
          Company Analyst
        </h1>
        <p className="text-gray-400 text-sm">
          Enter a company name to get an AI-powered investment report
        </p>
      </div>

      {/* Search */}
      <div className="w-full max-w-3xl mb-4">
        <div className="flex gap-3">
          <input
            className="flex-1 bg-gray-900 border border-gray-700 text-white rounded-xl px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500 transition"
            placeholder="e.g. Apple, Tesla, Ferrari..."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && analyze(company)}
            disabled={loading}
          />
          <button
            onClick={() => analyze(company)}
            disabled={loading || !company.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-6 py-3 text-sm font-semibold transition-colors"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {/* Quick picks */}
        <div className="flex flex-wrap gap-2 mt-3">
          {EXAMPLE_COMPANIES.map((c) => (
            <button
              key={c}
              onClick={() => analyze(c)}
              disabled={loading}
              className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 rounded-full px-3 py-1 transition-colors disabled:opacity-40"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="w-full max-w-3xl space-y-4 animate-pulse mt-4">
          <div className="h-28 bg-gray-900 rounded-2xl border border-gray-800" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-40 bg-gray-900 rounded-2xl border border-gray-800" />
            <div className="h-40 bg-gray-900 rounded-2xl border border-gray-800" />
          </div>
          <div className="h-24 bg-gray-900 rounded-2xl border border-gray-800" />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="w-full max-w-3xl mt-4 p-4 bg-red-950 border border-red-800 rounded-2xl text-red-300 text-sm">
          {error}
        </div>
      )}

      {/* Report */}
      {report && !loading && (
        <div className="w-full max-w-3xl space-y-4 mt-4">
          {/* Header card */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-2xl font-bold text-white">{report.company}</h2>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  {report.ticker !== "N/A" && (
                    <span className="text-sm font-mono bg-gray-800 px-2 py-0.5 rounded text-blue-400">
                      {report.ticker}
                    </span>
                  )}
                  <span className="text-sm text-gray-400">{report.sector}</span>
                  {report.founded !== "N/A" && (
                    <span className="text-sm text-gray-500">Est. {report.founded}</span>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div
                  className={`text-2xl font-bold px-5 py-2 rounded-xl border ${VERDICT_STYLES[report.verdict] ?? "bg-gray-800 text-gray-300 border-gray-700"}`}
                >
                  {report.verdict}
                </div>
                {report.price_target !== "N/A" && (
                  <span className="text-xs text-gray-500">Target: {report.price_target}</span>
                )}
                <span className={`text-xs font-medium ${CONFIDENCE_STYLES[report.confidence] ?? "text-gray-400"}`}>
                  {report.confidence} confidence
                </span>
              </div>
            </div>
            <p className="mt-4 text-gray-300 text-sm leading-relaxed">{report.overview}</p>
          </div>

          {/* Strengths & Risks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-3">
                Strengths
              </h3>
              <ul className="space-y-2">
                {report.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-emerald-500 mt-0.5 shrink-0">+</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-3">
                Risks
              </h3>
              <ul className="space-y-2">
                {report.risks.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-red-500 mt-0.5 shrink-0">−</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Financials & Market position */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-2">
                Financials
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">{report.financials}</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-2">
                Market Position
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">{report.market_position}</p>
            </div>
          </div>

          {/* Recent developments */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-2">
              Recent Developments
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">{report.recent_developments}</p>
          </div>

          {/* Reasoning */}
          <div
            className={`rounded-2xl p-5 border ${VERDICT_STYLES[report.verdict] ?? "bg-gray-800 border-gray-700"}`}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">
              Investment Reasoning — {report.verdict}
            </h3>
            <p className="text-sm leading-relaxed">{report.reasoning}</p>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-600 text-center pb-4">{report.disclaimer}</p>
        </div>
      )}

      <p className="text-gray-700 text-xs mt-8">
        Powered by Claude · Built with Next.js · Deployed on Vercel
      </p>
    </div>
  );
}