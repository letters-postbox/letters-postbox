"use client";

import React, { useState } from "react";

type Realm = "work" | "home" | "relationships";
type Threshold = "huminga" | "dumaloy" | "tumindig";

const PROMPT_MATRIX: Record<Realm, Record<Threshold, string>> = {
  work: {
    huminga: "What small weight did you set down at work today?",
    dumaloy: "What small, imperfect step did you take at work today?",
    tumindig: "What quiet boundary did you hold at work today?",
  },
  home: {
    huminga: "What small weight did you set down at home today?",
    dumaloy: "What small, imperfect step did you take at home today?",
    tumindig: "What quiet boundary did you hold at home today?",
  },
  relationships: {
    huminga: "What small weight did you set down in your relationships today?",
    dumaloy: "What small, imperfect step did you take in your relationships today?",
    tumindig: "What quiet boundary did you hold in your relationships today?",
  },
};

export default function PostboxApp() {
  const [realm, setRealm] = useState<Realm>("work");
  const [threshold, setThreshold] = useState<Threshold>("huminga");
  const [content, setContent] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const currentPrompt = PROMPT_MATRIX[realm][threshold];
  const MAX_CHARS = 140;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setContent("");
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-800 flex flex-col justify-center items-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-xl bg-white/60 backdrop-blur-sm border border-stone-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-serif tracking-tight text-stone-900">
            Letters.Postbox
          </h1>
          <p className="text-xs text-stone-500 tracking-wide uppercase font-medium">
            Non-Performative Micro-Shifts
          </p>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 1. Realm Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider">
                1. Select Realm
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["work", "home", "relationships"] as Realm[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRealm(r)}
                    className={`py-2 text-xs font-medium rounded-lg capitalize transition-all duration-150 ${
                      realm === r
                        ? "bg-stone-900 text-stone-50 shadow-sm"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Threshold Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider">
                2. Select Threshold
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["huminga", "dumaloy", "tumindig"] as Threshold[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setThreshold(t)}
                    className={`py-2 text-xs font-medium rounded-lg capitalize transition-all duration-150 ${
                      threshold === t
                        ? "bg-stone-900 text-stone-50 shadow-sm"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                    }`}
                  >
                    {t === "huminga" && "🌾 Huminga"}
                    {t === "dumaloy" && "🌊 Dumaloy"}
                    {t === "tumindig" && "🌳 Tumindig"}
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt Display */}
            <div className="pt-2 pb-1 border-t border-stone-200/60">
              <p className="text-base sm:text-lg font-serif italic text-stone-700 leading-snug">
                "{currentPrompt}"
              </p>
            </div>

            {/* Input Box & Dynamic 140 Character Counter */}
            <div className="space-y-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={MAX_CHARS}
                rows={2}
                required
                className="w-full bg-transparent border-b border-stone-300 py-2 text-stone-800 focus:outline-none focus:border-stone-600 resize-none text-base tracking-wide break-words whitespace-pre-wrap placeholder:text-stone-400"
              />
              <div className="flex justify-between items-center text-xs text-stone-400 font-mono pt-1">
                <span>Micro-action entry</span>
                <span>
                  {content.length} / {MAX_CHARS}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!content.trim()}
              className="w-full py-3 bg-stone-900 hover:bg-stone-800 disabled:opacity-40 text-stone-50 font-medium rounded-xl text-sm transition-all shadow-sm"
            >
              I-drop sa Postbox
            </button>
          </form>
        ) : (
          /* Confirmation State */
          <div className="text-center py-8 space-y-4">
            <div className="space-y-2">
              <h2 className="text-xl font-serif text-stone-900">
                You chose differently today.
              </h2>
              <p className="text-sm italic text-stone-500">
                Kapag handa ka na, balik ka lang ulit.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium rounded-lg transition-all"
            >
              Mag-iwan ng isa pa
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
