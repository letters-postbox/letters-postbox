"use client";

import React, { useState } from "react";

interface TimeOption {
  time: string;
  label: string;
  targetIndex: number;
}

const TIME_OPTIONS: TimeOption[] = [
  { time: "5 MINS", label: "Para sa iba o sa iyo.", targetIndex: 2 },
  { time: "15 MINS", label: "Matatag na likod.", targetIndex: 6 },
  { time: "30 MINS", label: "Tahimik na pag-ugat.", targetIndex: 2 },
];

const SLIDES = [
  { type: "cover", title: "Tumindig", subtitle: "Roots in the dark.\nAnchoring deep beneath the surface." },
  { type: "time", title: "Choose your own pace." },
  { type: "prompt", text: "Showing up,\nwhile building yourself quietly." },
  { type: "prompt", text: "Para sa iba? Para sa iyo?" },
  { type: "prompt", text: "For others or your own peace?" },
  { type: "prompt", text: "Tahimik na pag-ugat, tunay na pundasyon." },
  { type: "prompt", text: "Are you grounded for what comes?" },
  { type: "prompt", text: "Tuwid na likod.\nMatatag ang pagkakatayo." },
  { type: "prompt", text: "Slowly anchoring yourself in your truth." },
  { type: "prompt", text: "What remains when no one watches?" },
  { type: "prompt", text: "Kailan ka huling tumindig para sa'yo?" },
  { type: "footer", title: "GO DEEPER", linkText: "Back to SEASON 1", linkUrl: "https://writeletterspostbox.substack.com/" },
];

export default function TumindigPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.targetTouches && e.targetTouches.length > 0) {
      setTouchStart(e.targetTouches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart === null) return;
    if (e.changedTouches && e.changedTouches.length > 0) {
      const touchEnd = e.changedTouches[0].clientX;
      const diff = touchStart - touchEnd;

      if (diff > 40 && currentIndex < SLIDES.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
      if (diff < -40 && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    }
    setTouchStart(null);
  };

  const currentSlide = SLIDES[currentIndex];

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-center items-center px-4 py-8 select-none">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-sm bg-white border border-[#e8e6e1] rounded-2xl p-8 min-h-[420px] flex flex-col justify-between shadow-sm relative transition-all"
      >
        <div className="flex justify-between items-center text-[11px] font-sans text-[#a39c93] tracking-widest pb-4 border-b border-[#f2f0eb]">
          <span className="capitalize font-medium text-[#b0382b]">Tumindig</span>
          <span>{currentIndex + 1} / {SLIDES.length}</span>
        </div>

        <div className="py-8 flex flex-col items-center justify-center text-center my-auto">
          {currentSlide.type === "cover" && (
            <div className="space-y-4">
              <h1 className="font-serif text-3xl text-[#545454] tracking-wide font-normal">
                {currentSlide.title}
              </h1>
              <p className="font-serif text-lg text-[#737373] whitespace-pre-line italic leading-relaxed">
                {currentSlide.subtitle}
              </p>
            </div>
          )}

          {currentSlide.type === "time" && (
            <div className="w-full space-y-6">
              <h2 className="font-serif text-xl text-[#545454]">
                {currentSlide.title}
              </h2>
              <div className="space-y-3 w-full max-w-xs mx-auto">
                {TIME_OPTIONS.map((opt) => (
                  <button
                    key={opt.time}
                    type="button"
                    onClick={() => setCurrentIndex(opt.targetIndex)}
                    className="w-full py-3 px-4 rounded-xl border border-[#e8e6e1] hover:border-[#b0382b] bg-[#faf9f6] hover:bg-white transition-all flex justify-between items-center text-left group cursor-pointer"
                  >
                    <span className="font-sans text-xs font-semibold text-[#b0382b] group-hover:scale-105 transition-transform">
                      {opt.time}
                    </span>
                    <span className="font-serif text-xs text-[#737373]">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentSlide.type === "prompt" && (
            <p className="font-serif text-xl md:text-2xl text-[#545454] leading-relaxed whitespace-pre-line">
              {"“"}{currentSlide.text}{"”"}
            </p>
          )}

          {currentSlide.type === "footer" && (
            <div className="space-y-6">
              <span className="font-sans text-xs tracking-widest text-[#a39c93] uppercase font-medium block">
                {currentSlide.title}
              </span>
              <a
                href={currentSlide.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-serif text-lg text-[#b0382b] underline underline-offset-4 hover:opacity-80 transition-opacity"
              >
                {currentSlide.linkText} →
              </a>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-[#f2f0eb]">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            className={`text-xs font-sans tracking-wide transition-colors ${
              currentIndex === 0
                ? "opacity-20 cursor-not-allowed"
                : "text-[#a39c93] hover:text-[#545454] cursor-pointer"
            }`}
          >
            ← Prev
          </button>

          <div className="flex gap-1.5">
            {SLIDES.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "w-4 bg-[#b0382b]" : "w-1.5 bg-[#e8e6e1]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={currentIndex === SLIDES.length - 1}
            onClick={() => setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1))}
            className={`text-xs font-sans tracking-wide transition-colors ${
              currentIndex === SLIDES.length - 1
                ? "opacity-20 cursor-not-allowed"
                : "text-[#a39c93] hover:text-[#545454] cursor-pointer"
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </main>
  );
}
