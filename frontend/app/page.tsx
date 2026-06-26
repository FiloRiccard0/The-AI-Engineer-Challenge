"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "coach";
  text: string;
};

const STARTER_PROMPTS = [
  "The VPN disconnects every 5 minutes 😭",
  "pip install failed for the 10th time",
  "My .env file is not being read",
  "Port 8080 is already in use",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "coach",
      text: "Welcome to Setup Survival HQ. 🧠💪\nYou're in the right place. What broke you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim()) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "";
      const res = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "coach", text: data.reply ?? data.detail ?? "..." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "coach",
          text: "Looks like the backend decided to take a break too. Classic. Try again in a second. 🫠",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-4 py-8 font-mono">
      {/* Header */}
      <div className="w-full max-w-2xl mb-6 text-center">
        <div className="text-4xl mb-2">🛠️🧠</div>
        <h1 className="text-2xl font-bold text-orange-400 tracking-tight">
          Setup Survival Coach
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Your sarcastic mental coach for surviving impossible setups
        </p>
      </div>

      {/* Chat window */}
      <div className="w-full max-w-2xl flex-1 bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden flex flex-col" style={{ minHeight: "60vh", maxHeight: "65vh" }}>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "coach" && (
                <span className="text-xl mr-2 mt-1">🧠</span>
              )}
              <div
                className={`rounded-2xl px-4 py-3 max-w-[80%] text-sm whitespace-pre-wrap leading-relaxed ${
                  msg.role === "user"
                    ? "bg-orange-500 text-white rounded-br-none"
                    : "bg-gray-800 text-gray-100 rounded-bl-none border border-gray-700"
                }`}
              >
                {msg.text}
              </div>
              {msg.role === "user" && (
                <span className="text-xl ml-2 mt-1">😤</span>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <span className="text-xl mr-2">🧠</span>
              <div className="bg-gray-800 border border-gray-700 rounded-2xl rounded-bl-none px-4 py-3 text-sm text-gray-400 animate-pulse">
                The coach is meditating on your suffering...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-700 p-3 flex gap-2">
          <input
            className="flex-1 bg-gray-800 text-white rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500 placeholder-gray-500"
            placeholder="Describe your setup problem..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white rounded-xl px-4 py-2 text-sm font-semibold transition-colors"
          >
            Send
          </button>
        </div>
      </div>

      {/* Starter prompts */}
      <div className="w-full max-w-2xl mt-4">
        <p className="text-gray-500 text-xs mb-2 text-center">Common issues 👇</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {STARTER_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => sendMessage(p)}
              disabled={loading}
              className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-600 text-gray-300 rounded-full px-3 py-1 transition-colors disabled:opacity-40"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <p className="text-gray-700 text-xs mt-6">
        Powered by Claude · Built with FastAPI + Next.js · Deployed on Vercel
      </p>
    </div>
  );
}
