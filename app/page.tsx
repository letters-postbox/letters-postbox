"use client";

import React, { useState } from "react";

type Threshold = "huminga" | "dumaloy" | "tumindig";

interface PromptData {
  id: Threshold;
  label: string;
  subtitle: string;
  question: string;
}

const THRESHOLDS: PromptData[] = [
  {
    id: "huminga",
    label: "Huminga",
    subtitle: "Threshold 1 • Body Check-In",
    question: "What small weight did you set down today?",
  },
  {
    id: "dumaloy",
    label: "Dumaloy",
    subtitle: "Threshold 2 • Letting Flow",
    question: "What small, imperfect step did you take today?",
  },
  {
    id: "tumindig",
    label: "Tumindig",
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
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-4 py-10 md:py-16 selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
      {/* Header Container */}
      <header className="max-w-xl mx-auto w-full text-center space-y-3 pt-2">
        <h1 className="font-poppins text-2xl md:text-3xl font-semibold text-[#545454] tracking-tight">
          Letters.Postbox
        </h1>
        <div className="space-y-1">
          <p className="font-poppins text-lg md:text-xl font-medium text-[#545454]">
            Hingang malalim.
          </p>
          <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed">
            Pwede kang matulala, manahimik, at mag-iwan ng linya.
          </p>
        </div>
      </header>

      {/* Main Sanctuary Card Container */}
      <div className="max-w-xl mx-auto w-full my-auto py-6">
        {!isSubmitted ? (
          <div className="bg-white border border-[#e8e6e1] rounded-2xl p-6 md:p-10 shadow-xs transition-all duration-300">
            {/* Threshold Tabs - Clean Text Pills (No Emojis) */}
            <nav className="flex justify-center gap-2 font-sans text-xs md:text-sm mb-8">
              {THRESHOLDS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2 rounded-full transition-all duration-200 cursor-pointer font-medium ${
                      isActive
                        ? "bg-[#b0382b] text-white shadow-xs"
                        : "bg-[#f2f0ea] text-[#737373] hover:bg-[#e8e5de]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Prompt Section */}
            <div className="text-center space-y-2 mb-8 px-2">
              <span className="block font-sans text-xs uppercase tracking-wider text-[#737373] font-medium">
                {currentPrompt.subtitle}
              </span>
              <p className="font-poppins text-xl md:text-2xl font-medium text-[#545454] leading-snug">
                “{currentPrompt.question}”
              </p>
            </div>

            {/* Textarea Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Isulat mo dito..."
                  rows={5}
                  className="w-full bg-[#faf9f6] border border-[#e2dfd7] rounded-xl p-4 md:p-5 text-base text-[#545454] placeholder-[#a39c93] focus:outline-none focus:border-[#b0382b] focus:ring-1 focus:ring-[#b0382b] transition-all resize-none font-sans leading-relaxed"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end items-center">
                <button
                  type="submit"
                  disabled={!note.trim()}
                  className={`px-7 py-3 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 flex items-center gap-2 ${
                    note.trim()
                      ? "bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-xs"
                      : "bg-[#e8e5de] text-[#a8a197] cursor-not-allowed"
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
          <div className="bg-white border border-[#e8e6e1] rounded-2xl p-8 md:p-12 shadow-xs text-center space-y-6 my-4">
            <h2 className="font-poppins text-2xl md:text-3xl font-medium text-[#545454]">
              Received.
            </h2>
            <p className="font-sans text-base text-[#737373] max-w-sm mx-auto leading-relaxed">
              Dahan-dahan. You may close this tab and return to your day.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-sans text-[#737373] hover:text-[#b0382b] underline underline-offset-4 transition-colors font-medium tracking-wide uppercase"
              >
                Drop another line
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Micro Footer */}
      <footer className="max-w-xl mx-auto w-full text-center pt-4 font-sans">
        <p className="text-xs text-[#737373] tracking-wide">
          Dahan dahan. At your own pace and time.
        </p>
      </footer>
    </main>
  );
}
