/* eslint-disable */

"use client";

import React, { useState } from "react";

const SEASON_1_URL = "https://writeletterspostbox.substack.com/p/season-1-huminga-dumaloy-tumindig?r=8lcof0&utm_campaign=post-expanded-share&utm_medium=web";

const SEASON_2_URL = "https://writeletterspostbox.substack.com/p/season-2-living-through-transition?r=8lcof0&utm_campaign=post-expanded-share&utm_medium=web";

const SUBSTACK_URL = "https://writeletterspostbox.substack.com/";

interface CategoryOption {
  code: string;
  label: string;
  targetIndex: number;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { code: "01", label: "Drain", targetIndex: 2 },
  { code: "02", label: "Tension", targetIndex: 3 },
  { code: "03", label: "Buffer", targetIndex: 4 },
  { code: "04", label: "Patterns", targetIndex: 5 },
  { code: "05", label: "Presence", targetIndex: 6 },
];

interface SlideData {
  type: "cover" | "category" | "prompt" | "footer";
  count?: string;
  title?: string;
  subtitle?: string;
  italicText?: string;
  bullets?: string[];
  footerText?: string;
}

const SLIDES: SlideData[] = [
  /* PAGE 0: COVER SLIDE */
  {
    type: "cover",
    title: "Hingang malalim",
    subtitle: "A space to map your patterns.",
  },
  /* PAGE 1: CATEGORY SELECTION SLIDE */
  {
    type: "category",
    title: "What’s Unfolding",
  },
  /* SCREEN 1 / 5: DRAIN */
  {
    type: "prompt",
    count: "1 / 5",
    title: "Anong bigat\nnang iyong\nbitbit?",
    subtitle: "Who or what are you holding onto right now?",
    italicText: "(For some: a person. For some: an expectation. For some: the need to be seen.)",
    footerText: "Why are you holding it?",
  },
  /* SCREEN 2 / 5: TENSION */
  {
    type: "prompt",
    count: "2 / 5",
    title: "Saan mo\nnararamda-\nman ito?",
    subtitle: "Where is the tightness living in your body?",
    italicText: "Your jaw? Shoulders? Chest? Belly? Feet?",
  },
  /* SCREEN 3 / 5: BUFFER */
  {
    type: "prompt",
    count: "3 / 5",
    title: "May oras\nka ba\nhuminga?",
    bullets: [
      "Where is your day too rigid?",
      "Where do you grip the tightest?",
      "Find one small space to pause. What would that look like?",
    ],
  },
  /* SCREEN 4 / 5: PATTERNS */
  {
    type: "prompt",
    count: "4 / 5",
    title: "Ang iyong\npag-ugat o\npag-kapit.",
    subtitle: "What is the work you are doing that no one else sees?",
  },
  /* SCREEN 5 / 5: PRESENCE */
  {
    type: "prompt",
    count: "5 / 5",
    title: "Matatag na\npagkaka-\ntayo.",
    subtitle: "How do you show up when nothing is resolved?",
  },
  /* END / FOOTER SLIDE */
  {
    type: "footer",
  },
];

export default function GoDeeperPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.targetTouches && e.targetTouches.length > 0 && e.targetTouches[0]) {
      setTouchStart(e.targetTouches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart === null) return;
    if (e.changedTouches && e.changedTouches.length > 0 && e.changedTouches[0]) {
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
    <main className="min-h-screen bg-[#f7f5f0] text-[#2c2c2c] flex flex-col justify-center items-center px-4 py-6 select-none font-sans overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap');
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.35s ease-out forwards;
        }
      `}</style>

      {/* Main Card Container */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-[350px] h-[80vh] max-h-[580px] min-h-[480px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden transition-all bg-[#fbf9f5] text-[#2c2c2c]"
      >
        {/* Top Header Microtext */}
        {currentSlide.type === "prompt" && (
          <div className="w-full pt-6 px-7 z-10">
            <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#8e8880] tracking-wide">
              <span>Go Deeper</span>
              <span>{currentSlide.count}</span>
            </div>
          </div>
        )}

        {/* Content Area with Soft Fade-In Animation */}
        <div key={currentIndex} className="flex-1 flex flex-col justify-center px-7 z-10 py-3 my-auto animate-fade-in">
          {/* PAGE 0: COVER SLIDE (letters.postbox is inside here) */}
          {currentSlide.type === "cover" && (
            <div className="text-center space-y-4 my-auto">
              <div className="pb-1">
                <a
                  href={SUBSTACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[11px] tracking-widest text-[#b0382b] hover:opacity-80 transition-opacity duration-300 uppercase font-medium inline-block touch-manipulation"
                >
                  {"letters.postbox"}
                </a>
              </div>
              <h1 className="font-['Poppins'] text-[30px] font-bold leading-tight text-[#2c2c2c]">
                {currentSlide.title}
              </h1>
              <p className="font-['Inter'] text-[15px] text-[#545454] leading-relaxed max-w-[260px] mx-auto">
                {currentSlide.subtitle}
              </p>
            </div>
          )}

          {/* PAGE 1: CATEGORY SELECTION SLIDE */}
          {currentSlide.type === "category" && (
            <div className="text-center space-y-6 my-auto">
              <h2 className="font-['Poppins'] text-[26px] font-bold leading-tight text-[#2c2c2c]">
                {currentSlide.title}
              </h2>
              <div className="space-y-3 pt-1 text-left max-w-[230px] mx-auto">
                {CATEGORY_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setCurrentIndex(opt.targetIndex)}
                    className="w-full flex items-center gap-3 font-['Poppins'] text-[17px] font-medium text-[#2c2c2c] hover:text-[#b0382b] transition-colors cursor-pointer py-1"
                  >
                    <span className="font-['Inter'] text-[14px] text-[#8e8880]">{opt.code} |</span>
                    <span className="font-bold underline decoration-[#b0382b] underline-offset-4 text-[#b0382b]">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PAGES 2-6: PROMPT SLIDES (1 to 5) */}
          {currentSlide.type === "prompt" && (
            <div className="text-left space-y-3 my-auto">
              <h2 className="font-['Poppins'] text-[24px] sm:text-[25px] font-bold leading-[1.35] text-[#2c2c2c] whitespace-pre-line">
                {currentSlide.title}
              </h2>
              {currentSlide.subtitle && (
                <p className="font-['Inter'] text-[14px] text-[#4a4a4a] leading-normal">
                  {currentSlide.subtitle}
                </p>
              )}
              {currentSlide.italicText && (
                <p className="font-['Inter'] text-[12.5px] italic text-[#6e685f] leading-normal pt-0.5">
                  {currentSlide.italicText}
                </p>
              )}
              {Array.isArray(currentSlide.bullets) && (
                <ul className="space-y-2 pt-0.5 font-['Inter'] text-[14px] text-[#4a4a4a] leading-normal">
                  {currentSlide.bullets.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#8e8880] select-none">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {currentSlide.footerText && (
                <p className="font-['Inter'] text-[14px] font-normal text-[#4a4a4a] pt-1">
                  {currentSlide.footerText}
                </p>
              )}
            </div>
          )}

          {/* PAGE 7: END / FOOTER SLIDE */}
          {currentSlide.type === "footer" && (
            <div className="text-center space-y-8 my-auto">
              <div className="space-y-1.5">
                <p className="font-['Poppins'] text-[16px] font-normal text-[#6e685f]">
                  Back to
                </p>
                <a
                  href={SEASON_1_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] text-[21px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                >
                  SEASON 1
                </a>
              </div>
              <div className="space-y-1.5 pt-2">
                <p className="font-['Poppins'] text-[16px] font-normal text-[#6e685f]">
                  Next:
                </p>
                <a
                  href={SEASON_2_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] text-[21px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                >
                  SEASON 2
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Microfooter Text (Pure Copyright) */}
        {currentSlide.type === "prompt" && (
          <div className="w-full pb-6 px-7 z-10 text-center font-['Inter'] text-[11px] text-[#8e8880] leading-snug">
            <p>© 2026 Light Up</p>
          </div>
        )}

        {/* Bottom Navigation Controls */}
        <div className="w-full py-3 px-6 border-t flex justify-between items-center font-['Inter'] text-[11px] z-10 bg-[#f2efe9]/60 border-[#e8e4db] text-[#8e8880]">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            className={`transition-colors ${
              currentIndex === 0
                ? "opacity-20 cursor-not-allowed"
                : "hover:text-[#2c2c2c] cursor-pointer"
            }`}
          >
            ← Prev
          </button>
          <div className="flex gap-1.5">
            {SLIDES.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "w-4 bg-[#b0382b]" : "w-1.5 bg-[#dcd9d0]"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            disabled={currentIndex === SLIDES.length - 1}
            onClick={() => setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1))}
            className={`transition-colors ${
              currentIndex === SLIDES.length - 1
                ? "opacity-20 cursor-not-allowed"
                : "hover:text-[#2c2c2c] cursor-pointer"
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </main>
  );
}
