"use client";

import React, { useState } from "react";

const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";
const SUBSTACK_URL = "https://writeletterspostbox.substack.com/";
const CANVA_LINK = "https://letterspostbox.my.canva.site/huminga-30-mins";

export default function HumingaCheckInPage() {
  const [entryText, setEntryText] = useState("");
  const [isSavedLocally, setIsSavedLocally] = useState(false);

  const MAX_CHARS = 1000;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entryText.trim()) return;

    if (typeof window !== "undefined") {
      const savedEntries = JSON.parse(
        localStorage.getItem("huminga_checkin_entries") || "[]"
      );
      savedEntries.unshift({
        id: Date.now().toString(),
        threshold: "huminga",
        text: entryText.trim(),
        date: new Date().toISOString(),
      });
      localStorage.setItem("huminga_checkin_entries", JSON.stringify(savedEntries));
    }

    setIsSavedLocally(true);
  };

  const handleReset = () => {
    setEntryText("");
    setIsSavedLocally(false);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-10 md:py-16 selection:bg-[#b0382b]/20 selection:text-[#b0382b] font-sans">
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

      {/* 1. Header (Clean - Title & Subtitle from Sources) */}
      <header className="max-w-md mx-auto w-full text-center space-y-2 pt-2">
        <div className="animate-soft-fade space-y-2 pt-3">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
            {"Huminga."}
          </h1>
          <p className="font-sans text-xs md:text-sm text-[#737373] tracking-wide uppercase font-medium pt-1">
            {"Bound by duty. Standing at the edge."}
          </p>
        </div>
      </header>

      {/* 2. Main Check-In Area */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        <div className="animate-soft-fade space-y-6">
          {/* Exact Couplet & Anchor Question from Sources */}
          <div className="text-center space-y-3 pt-2">
            <p className="font-serif text-lg md:text-xl italic text-[#545454] leading-relaxed max-w-sm mx-auto">
              {"“Pigil ba ang hininga mo sa gusto mong maitawid?”"}
            </p>
            <p className="font-sans text-xs md:text-sm text-[#737373] pt-1">
              {"Ano ang tunay na kailangan mong ilapag o bitawan ngayong araw?"}
            </p>
          </div>

          {/* Form or Saved Confirmation */}
          {isSavedLocally ? (
            <div className="bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-6 md:p-8 space-y-4 text-center shadow-sm animate-soft-fade">
              <h2 className="font-serif text-xl text-[#545454]">
                {"Naitabi na sa iyong pahina."}
              </h2>
              <p className="font-sans text-xs text-[#737373] leading-relaxed">
                {"Naka-save ito nang ligtas sa iyong browser. Pwede kang magpatuloy o mag-hininga muna."}
              </p>
              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-[#b0382b] text-white hover:bg-[#962e23] font-sans text-xs tracking-wide font-medium transition-all duration-300 cursor-pointer shadow-sm"
                >
                  {"Mag-iwan pa ng linya"}
                </button>
                <a
                  href={CANVA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] underline underline-offset-4 transition-colors pt-1"
                >
                  {"Open Huminga Check-in Deck →"}
                </a>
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

                <a
                  href={CANVA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[11px] text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 pt-1"
                >
                  {"o buksan ang Huminga Check-in Deck →"}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* 3. Micro-Footer Area (Copyright + Substack Link) */}
      <footer className="text-center pt-8 pb-4 max-w-md mx-auto w-full space-y-2">
        <p className="font-sans text-[10px] tracking-widest text-[#a39c93] uppercase font-medium">
          {"© 2026 Light Up"}
        </p>
        <div>
          <a
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] text-[#a39c93] hover:text-[#b0382b] underline transition-colors inline-block"
          >
            {SUBSTACK_DOMAIN}
          </a>
        </div>
      </footer>
    </main>
  );
}
