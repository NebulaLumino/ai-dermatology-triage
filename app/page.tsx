"use client";

import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!inputs.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const data = await res.json();
      setResult(data.result || "No result returned.");
    } catch (e) {
      setResult("Error: " + String(e));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8 gap-8">
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent mb-2">
            🔍 Dermatology Skin Condition Triage
          </h1>
          <p className="text-gray-400 text-lg">
            Input lesion description, distribution, duration, demographics, and symptoms to receive a ranked differential with ABCDE melanoma check and telederm referral criteria.
          </p>
        </div>

        <div className="bg-gray-800/50 border border-purple-500/20 rounded-2xl p-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-purple-300 uppercase tracking-wide">
            Lesion / Patient Inputs
          </label>
          <textarea
            className="w-full bg-gray-900/80 border border-purple-500/30 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            rows={10}
            placeholder={`Example:\nLesion: raised, pigmented, 8mm, irregular border\nDistribution: back, single lesion\nDuration: 6 months, slowly enlarging\nDemographics: M, 62, fair skin, outdoor occupation\nSymptoms: no pain, no bleeding, occasional itch\nFamily history: father - melanoma at 70\n\nPaste lesion data here...`}
            value={inputs}
            onChange={(e) => setInputs(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputs.trim()}
            className="bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors self-end"
          >
            {loading ? "Triaging..." : "Generate Triage Report"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-4">Differential Diagnosis & Triage</h2>
            <div className="prose prose-invert prose-purple max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
