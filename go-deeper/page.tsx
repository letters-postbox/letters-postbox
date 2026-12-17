/* eslint-disable */
"use client";

import React, { useState } from "react";

const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";
const SUBSTACK_URL = "https://" + SUBSTACK_DOMAIN;

interface SlideData {
  type: "cover" | "prompt" | "footer";
  title?: string;
  count?: string;
  subtitle?: string;
  body?: string | string[];
  italicText?: string;
  footerText?: string;
}

const SLIDES: SlideData[] = [
  /* COVER / INTRO SLIDE */
  {
    type: "cover",
    title: "Integration\nPrompts.",
    subtitle: "A 5-screen space to trace and ground your holding patterns.",
  },
  /* SCREEN 1: DRAIN */
  {
    type: "prompt",
    count: "1 / 5",
    title: "Anong bigat\nang iyong\nbitbit?",
    subtitle: "Who or what are you holding onto right now?",
    italicText: "(For some: a person. For some: an expectation. For some: the need to be seen.)",
    footerText: "Why are you holding it?",
  },
  /* SCREEN 2: TENSION */
  {
    type: "prompt",
    count: "2 / 5",
    title: "Saan mo\nnararamda-\nman ito?",
    subtitle: "Where is the tightness living in your body?",
    italicText: "Your jaw? Shoulders? Chest? Belly? Feet?",
  },
  /* SCREEN 3: BUFFER */
  {
    type: "prompt",
    count: "3 / 5",
    title: "May oras\nka ba\nhuminga?",
    body: [
      "Where is your day too rigid?",
      "Where do you grip the tightest?",
      "Find one small space to pause. What would that look like?",
    ],
  },
  /* SCREEN 4: PATTERNS */
  {
    type: "prompt",
    count: "4 / 5",
    title: "Ang iyong\npag-ugat o\npag-kapit.",
    subtitle: "What is the work you are doing that no one else sees?",
  },
  /* SCREEN 5: PRESENCE */
  {
    type: "prompt",
    count: "5 / 5",
    title: "Matatag na\npagkaka-\ntayo.",
    subtitle: "How do you show up when nothing is resolved?",
  },
  /* FOOTER / END SLIDE */
  {
    type: "footer",
  },
];

export default function GoDeeperPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.targetTouches && e.targetTouches.length > 0 && e.targetTouches) {
      setTouchStart(e.targetTouches.clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart === null) return;
    if (e.changedTouches && e.changedTouches.length > 0 && e.changedTouches) {
      const touchEnd = e.changedTouches.clientX;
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
    <main className="min-h-screen bg-[#f7f5f0] text-[#2c2c2c] flex flex-col justify-center items-center px-4 py-4 select-none font-sans overflow-hidden">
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
          <div className="w-full pt-7 px-8 z-10">
            <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#8e8880] tracking-wide">
              <span>Go Deeper</span>
              <span>{currentSlide.count}</span>
            </div>
          </div>
        )}

        {/* Content Area with Soft Fade-In Animation */}
        <div key={currentIndex} className="flex-1 flex flex-col justify-center px-8 z-10 py-4 my-auto animate-fade-in">
          {/* COVER SLIDE */}
          {currentSlide.type === "cover" && (
            <div className="text-center space-y-6 my-auto">
              <h1 className="font-['Poppins'] text-[30px] font-bold leading-tight text-[#2c2c2c] whitespace-pre-line">
                {currentSlide.title}
              </h1>
              <p className="font-['Inter'] text-[15px] text-[#545454] leading-relaxed max-w-[260px] mx-auto">
                {currentSlide.subtitle}
              </p>
              <button
                type="button"
                onClick={() => setCurrentIndex(1)}
                className="mt-4 font-['Poppins'] text-[18px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
              >
                BEGIN PAUSE →
              </button>
            </div>
          )}

          {/* PROMPT SLIDES (1 to 5) */}
          {currentSlide.type === "prompt" && (
            <div className="text-left space-y-5 my-auto">
              {/* Bold Headline */}
              <h2 className="font-['Poppins'] text-[26px] sm:text-[27px] font-bold leading-snug text-[#2c2c2c] whitespace-pre-line">
                {currentSlide.title}
              </h2>

              {/* Subtitle / Question */}
              {currentSlide.subtitle && (
                <p className="font-['Inter'] text-[16px] text-[#4a4a4a] leading-relaxed">
                  {currentSlide.subtitle}
                </p>
              )}

              {/* Italic Context Note (e.g. Screen 1 & 2) */}
              {currentSlide.italicText && (
                <p className="font-['Inter'] text-[14px] italic text-[#6e685f] leading-relaxed pt-1">
                  {currentSlide.italicText}
                </p>
              )}

              {/* Bullet Points (Screen 3 Buffer) */}
              {Array.isArray(currentSlide.body) && (
                <ul className="space-y-3 pt-1 font-['Inter'] text-[15px] text-[#4a4a4a] leading-relaxed">
                  {currentSlide.body.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#8e8880]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Closing Question / Anchor (Screen 1) */}
              {currentSlide.footerText && (
                <p className="font-['Inter'] text-[16px] text-[#4a4a4a] pt-2">
                  {currentSlide.footerText}
                </p>
              )}
            </div>
          )}

          {/* FOOTER / END SLIDE */}
          {currentSlide.type === "footer" && (
            <div className="text-center space-y-9 my-auto">
              <div>
                <a
                  href={SUBSTACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] text-[21px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                >
                  GO DEEPER
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-['Poppins'] text-[18px] font-normal text-[#545454]">
                  Back to
                </p>
                <a
                  href={SUBSTACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] text-[21px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                >
                  SEASON 1
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer Microtext */}
        {currentSlide.type === "prompt" && (
          <div className="w-full pb-7 px-8 z-10 text-center font-['Inter'] text-[11px] text-[#8e8880] leading-snug space-y-2.5">
            <div>
              <p>© 2026 Light Works | Dom Sagaran</p>
              <a
                href={SUBSTACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#b0382b] transition-colors inline-block mt-0.5"
              >
                {SUBSTACK_DOMAIN}
              </a>
            </div>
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
