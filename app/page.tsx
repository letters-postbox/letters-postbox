"use client";

import React, { useState } from "react";

type Threshold = "huminga" | "dumaloy" | "tumindig";

interface PromptData {
  id: Threshold;
  label: string;
  emoji: string;
  subtitle: string;
  question: string;
}

const THRESHOLDS: PromptData[] = [
  {
    id: "huminga",
    label: "Huminga",
    emoji: "🌿",
    subtitle: "Threshold 1 • Body Check-In",
    question: "What small weight did you set down today?",
  },
  {
    id: "dumaloy",
    label: "Dumaloy",
    emoji: "🍃",
    subtitle: "Threshold 2 • Letting Flow",
    question: "What small, imperfect step did you take today?",
  },
  {
    id: "tumindig",
    label: "Tumindig",
    emoji: "🪵",
    subtitle: "Threshold 3 • Quiet Sovereignty",
    question: "What quiet boundary did you hold today?",
  },
];

export default function PostboxPage() {
  const [activeTab, setActiveTab] = useState<Threshold>("huminga");
  const [note, setNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentPrompt = THRESHOLDS.find((t) => t.id === activeTab)!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setNote("");
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#2B2927] flex flex-col justify-between px-4 py-10 md:py-16 selection:bg-[#B0382B]/15 selection:text-[#B0382B]">
      {/* Substack Style Header */}
      <header className="max-w-xl mx-auto w-full text-center space-y-3 pt-2">
        <div className="inline-flex items-center justify-center gap-2 font-sans text-xs tracking-widest uppercase text-[#8C857B] font-semibold">
          <span>Letters.Postbox</span>
          <span className="text-[#C5BEB5]">•</span>
          <span>Sanctuary Field Note</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-serif font-normal text-[#1A1918] tracking-tight leading-tight">
          Hingang malalim.
        </h1>

        <p className="text-base font-serif italic text-[#6E675F] max-w-md mx-auto leading-relaxed">
          Pwede kang matulala, manahimik, at mag-iwan ng linya.
        </p>

        <div className="w-12 h-[1px] bg-[#E2DCD5] mx-auto pt-2" />
      </header>

      {/* Canva Sanctuary Card Container */}
      <div className="max-w-xl mx-auto w-full my-auto py-6">
        {!isSubmitted ? (
          <div className="bg-white border border-[#EAE5DF] rounded-2xl p-6 md:p-10 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] transition-all duration-300">
            {/* Canva Style Threshold Tabs */}
            <nav className="flex justify-center gap-2 font-sans text-xs md:text-sm mb-8">
              {THRESHOLDS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? "bg-[#B0382B] text-white shadow-sm font-medium"
                        : "bg-[#F4F0EB] text-[#6E675F] hover:bg-[#EAE4DD]"
                    }`}
                  >
                    <span>{tab.emoji}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Substack Pullquote Prompt */}
            <div className="text-center space-y-2 mb-8 px-2">
              <span className="block font-sans text-xs uppercase tracking-wider text-[#9E978C] font-medium">
                {currentPrompt.subtitle}
              </span>
              <p className="text-xl md:text-2xl font-serif font-normal text-[#1A1918] leading-snug">
                “{currentPrompt.question}”
              </p>
            </div>

            {/* Writing Field */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Isulat mo dito..."
                  rows={5}
                  className="w-full bg-[#FAF8F5] border border-[#E2DCD5] rounded-xl p-4 md:p-5 text-base text-[#2B2927] placeholder-[#A39C93] focus:outline-none focus:border-[#B0382B] focus:ring-1 focus:ring-[#B0382B] transition-all resize-none font-serif leading-relaxed"
                />
              </div>

              {/* Action Button */}
              <div className="flex justify-end items-center">
                <button
                  type="submit"
                  disabled={!note.trim()}
                  className={`px-7 py-3 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 flex items-center gap-2 ${
                    note.trim()
                      ? "bg-[#B0382B] text-white hover:bg-[#942E23] cursor-pointer shadow-sm"
                      : "bg-[#EAE5DF] text-[#A8A197] cursor-not-allowed"
                  }`}
                >
                  <span>Leave it here</span>
                  <span>➔</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="bg-white border border-[#EAE5DF] rounded-2xl p-8 md:p-12 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] text-center space-y-6 my-4">
            <div className="w-10 h-10 bg-[#F4F0EB] text-[#B0382B] rounded-full flex items-center justify-center mx-auto text-lg">
              🌿
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-normal text-[#1A1918]">
              Received.
            </h2>
            <p className="text-base font-serif italic text-[#6E675F] max-w-sm mx-auto leading-relaxed">
              Dahan-dahan. You may close this tab and return to your day.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-sans text-[#8C857B] hover:text-[#B0382B] underline underline-offset-4 transition-colors font-medium tracking-wide uppercase"
              >
                Drop another line
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
