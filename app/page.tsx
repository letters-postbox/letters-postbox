"use client";

import React, { useState } from "react";

type Threshold = "huminga" | "dumaloy" | "tumindig";

interface PromptData {
  id: Threshold;
  label: string;
  emoji: string;
  question: string;
}

const THRESHOLDS: PromptData[] = [
  {
    id: "huminga",
    label: "Huminga",
    emoji: "🌿",
    question: "What small weight did you set down today?",
  },
  {
    id: "dumaloy",
    label: "Dumaloy",
    emoji: "🍃",
    question: "What small, imperfect step did you take today?",
  },
  {
    id: "tumindig",
    label: "Tumindig",
    emoji: "🪵",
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
    <main className="min-h-screen bg-[#FBF9F6] text-[#2D2B2A] flex flex-col justify-between px-6 py-12 font-serif selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
      <header className="max-w-lg mx-auto w-full text-center space-y-3 pt-6">
        <h1 className="text-sm font-sans tracking-widest uppercase text-[#7A7571]">
          Letters.Postbox
        </h1>
        <div className="space-y-1">
          <p className="text-2xl md:text-3xl font-medium text-[#1F1E1D]">
            Hingang malalim.
          </p>
          <p className="text-base text-[#66615C] font-normal leading-relaxed">
            Pwede kang matulala, manahimik, at mag-iwan ng linya.
          </p>
        </div>
      </header>

      <div className="max-w-lg mx-auto w-full my-auto py-8">
        {!isSubmitted ? (
          <div className="space-y-8 transition-all duration-500 ease-out">
            <nav className="flex justify-center gap-2 md:gap-3 font-sans text-sm">
              {THRESHOLDS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? "bg-[#b0382b] text-white shadow-sm font-medium"
                        : "bg-[#F2EEE9] text-[#5C5752] hover:bg-[#E8E2DA]"
                    }`}
                  >
                    <span>{tab.emoji}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="text-center px-4">
              <p className="text-lg md:text-xl text-[#2B2826] font-normal leading-snug">
                {currentPrompt.question}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type here…"
                  rows={5}
                  className="w-full bg-[#FFFFFF] border border-[#E5DFD7] rounded-xl p-4 text-base text-[#2D2B2A] placeholder-[#AAA5A0] focus:outline-none focus:border-[#b0382b] focus:ring-1 focus:ring-[#b0382b] transition-all resize-none shadow-xs font-sans leading-relaxed"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!note.trim()}
                  className={`px-6 py-2.5 rounded-full font-sans text-sm tracking-wide transition-all duration-300 flex items-center gap-2 ${
                    note.trim()
                      ? "bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-sm"
                      : "bg-[#E5DFD7] text-[#99938D] cursor-not-allowed"
                  }`}
                >
                  <span>Leave it here</span>
                  <span className="text-xs">➔</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center space-y-6 py-12 transition-all duration-700 ease-in-out">
            <h2 className="text-3xl font-medium text-[#1F1E1D]">Received.</h2>
            <p className="text-base text-[#66615C] font-normal leading-relaxed max-w-xs mx-auto">
              Dahan-dahan. Close the tab and return to your day.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="text-xs font-sans text-[#7A7571] hover:text-[#b0382b] underline underline-offset-4 transition-colors"
              >
                Drop another line
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="max-w-lg mx-auto w-full text-center pt-6 font-sans">
        <p className="text-xs text-[#9E9893] tracking-wide">
          No likes, no algorithms, no performance. Just a quiet container.
        </p>
      </footer>
    </main>
  );
}
