"use client";

import React, { useState } from "react";

type Threshold = "huminga" | "dumaloy" | "tumindig";

interface WritingSpacePrompt {
  id: Threshold;
  title: string;
  subtitle: string;
  couplet: string;
  question: string;
  canvaLink?: string;
}

const PROMPTS: Record<Threshold, WritingSpacePrompt> = {
  huminga: {
    id: "huminga",
    title: "Huminga",
    subtitle: "Setting down a weight",
    couplet: "Pigil ba ang hininga mo sa gusto mong maitawid?",
    question: "Ano ang tunay na kailangan mong ilapag o bitawan ngayong araw?",
    canvaLink: "https://canva.link/narqziuwufaimzd",
  },
  dumaloy: {
    id: "dumaloy",
    title: "Dumaloy",
    subtitle: "Taking an imperfect step",
    couplet: "Malaya bang gumagalaw ang katawan mo sa pilit mong binubuo?",
    question: "Anong maliit at hindi perpektong hakbang ang pwede mong gawin ngayon?",
    canvaLink: "https://canva.link/ab2id8tdp0phpf3",
  },
  tumindig: {
    id: "tumindig",
    title: "Tumindig",
    subtitle: "Holding a quiet boundary",
    couplet: "Saan mas napupunta ang lakas mo: sa pagtayo mo, o sa pag-alalay sa iba?",
    question: "Saan mo kailangang maglagay ng tahimik na hangganan para sa iyong sarili?",
    canvaLink: "https://canva.link/z8ag9rwl7zg4rr3",
  },
};

export default function WritingSpacePage() {
  const [activeThreshold, setActiveThreshold] = useState<Threshold>("huminga");
  const [entryText, setEntryText] = useState("");
  const [isSavedLocally, setIsSavedLocally] = useState(false);

  const currentPrompt = PROMPTS[activeThreshold];
  const MAX_CHARS = 1000;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entryText.trim()) return;

    if (typeof window !== "undefined") {
      const savedEntries = JSON.parse(
        localStorage.getItem("writing_space_entries") || "[]"
      );
      savedEntries.unshift({
        id: Date.now().toString(),
        threshold: activeThreshold,
        text: entryText.trim(),
        date: new Date().toISOString(),
      });
      localStorage.setItem("writing_space_entries", JSON.stringify(savedEntries));
    }

    setIsSavedLocally(true);
  };

  const handleReset = () => {
    setEntryText("");
    setIsSavedLocally(false);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-10 md:py-16 selection:bg-[#b0382b]/20 selection:text-[#b0382b]">
      <style>{`
        @keyframes softEntrance {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-soft-fade {
          animation: softEntrance 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* 1. Permanent Brand Header */}
      <header className="max-w-md mx-auto w-full text-center space-y-4 pt-2">
        <div className="pb-1">
          <a
            href="https://writeletterspostbox.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] tracking-widest text-[#b0382b] hover:opacity-80 transition-opacity duration-300 uppercase font-medium inline-block touch-manipulation"
          >
            {"letters.postbox"}
          </a>
        </div>

        <div className="animate-soft-fade space-y-2 pt-3">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
            {"Upo ka muna."}
          </h1>
          <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
            {"Isang tahimik na espasyo para sa iyong sariling pahina."}
          </p>
        </div>
      </header>

      {/* 2. Main Writing Space Area */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        <div className="animate-soft-fade space-y-6">
          {/* Threshold Tabs */}
          <div className="flex justify-center gap-7 font-sans text-xs tracking-wider uppercase w-full border-b border-[#e8e6e1]/50 pb-4">
            {(Object.keys(PROMPTS) as Threshold[]).map((key) => {
              const tab = PROMPTS[key];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveThreshold(tab.id);
                    setIsSavedLocally(false);
                  }}
                  className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none relative pb-1 ${
                    activeThreshold === tab.id
                      ? "text-[#545454] font-semibold border-b-2 border-[#b0382b]"
                      : "text-[#a39c93] hover:text-[#545454]"
                  }`}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>

          {/* Prompt / Question */}
          <div className="text-center space-y-2 pt-2">
            <p className="font-serif text-lg md:text-xl italic text-[#545454] leading-relaxed max-w-sm mx-auto">
              {"“"}{currentPrompt.couplet}{"”"}
            </p>
            <p className="font-sans text-xs md:text-sm text-[#737373] pt-1">
              {currentPrompt.question}
            </p>
          </div>

          {/* Form or Confirmation */}
          {isSavedLocally ? (
            <div className="bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-6 md:p-8 space-y-4 text-center shadow-sm animate-soft-fade">
              <h2 className="font-serif text-xl text-[#545454]">
                {"Naitabi na sa iyong pahina."}
              </h2>
              <p className="font-sans text-xs text-[#737373] leading-relaxed">
                {
                  "Naka-save ito nang ligtas sa iyong browser. Pwede kang magpatuloy o mag-hininga muna."
                }
              </p>
              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-[#b0382b] text-white hover:bg-[#962e23] font-sans text-xs tracking-wide font-medium transition-all duration-300 cursor-pointer shadow-sm"
                >
                  {"Mag-iwan pa ng linya"}
                </button>
                {currentPrompt.canvaLink && (
                  <a
                    href={currentPrompt.canvaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] underline underline-offset-4 transition-colors"
                  >
                    {"Open Canva Writing Template →"}
                  </a>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-5 pt-1 flex flex-col items-center">
              <div className="space-y-1.5 w-full">
                <textarea
                  value={entryText}
                  onChange={(e) => setEntryText(e.target.value)}
                  placeholder="Isulat dito ang iyong hininga..."
                  rows={6}
                  maxLength={MAX_CHARS}
                  className="w-full bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-4 md:p-5 text-sm md:text-base text-[#545454] placeholder-[#a39c93] placeholder:italic focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-sm"
                />
                <div className="text-right text-[11px] font-sans text-[#a39c93] tracking-wide pr-1">
                  {MAX_CHARS - entryText.length} {"characters left"}
                </div>
              </div>

              {/* Somatic Grounding Micro-Footer */}
              <p className="font-sans text-[11px] text-[#a39c93] italic tracking-wide text-center pt-1 pb-1">
                {"Dahan-dahan. At your own pace and time."}
              </p>

              <div className="flex flex-col items-center gap-3 w-full">
                <button
                  type="submit"
                  disabled={!entryText.trim()}
                  className={`px-8 py-3 rounded-full font-sans text-xs tracking-wide font-medium transition-all duration-300 touch-manipulation select-none ${
                    entryText.trim()
                      ? "bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-sm"
                      : "bg-[#e8e5de] text-[#a8a197] cursor-not-allowed"
                  }`}
                >
                  {"Itabi sa aking pahina"}
                </button>

                {currentPrompt.canvaLink && (
                  <a
                    href={currentPrompt.canvaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[11px] text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 pt-1"
                  >
                    {"o buksan ang Canva template →"}
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>

      {/* 3. Permanent Micro-Footer Area */}
      <footer className="text-center pt-8 pb-4 max-w-md mx-auto w-full space-y-3">
        <div className="pt-2">
          <p className="font-sans text-[10px] tracking-widest text-[#a39c93] uppercase font-medium">
            {"© 2026 Light Up"}
          </p>
        </div>
      </footer>
    </main>
  );
}
