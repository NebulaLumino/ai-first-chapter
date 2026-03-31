"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are an expert first-chapter critique specialist. Evaluate the submitted first chapter against industry benchmarks for opening pages. Assess: opening hook strength (first sentence, first paragraph), pacing, voice clarity, world-building introduction, character establishment, stakes clarity, and whether the reader is given a reason to keep reading. Provide specific revision suggestions with examples. Use industry-standard first-page criteria (agent and editor benchmarks).`;

export default function FirstChapterPage() {
  const [chapter, setChapter] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapter.trim()) {
      setError("Please paste your first chapter.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Analyze this first chapter against first-page benchmarks and industry standards:\n\n${chapter}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: "hsl(150, 70%, 45%)" }}
          >
            First Chapter Hook Analyzer
          </h1>
          <p className="text-gray-400">
            Paste your first chapter and get expert feedback on the opening hook, pacing, voice, and revision suggestions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Your First Chapter
            </label>
            <textarea
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder="Paste your complete first chapter here for analysis..."
              rows={16}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors resize-none font-mono text-sm"
            />
          </div>
          {error && (
            <p className="text-sm" style={{ color: "hsl(150, 70%, 45%)" }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(150, 70%, 45%)" }}
          >
            {loading ? "Analyzing First Chapter..." : "Analyze Hook & Provide Revision Suggestions"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
