"use client";

import React, { useState } from "react";

interface TimeOption {
  time: string;
  label: string;
  targetIndex: number;
}

const TIME_OPTIONS: TimeOption[] = [
  { time: "5 MINS", label: "May higpit.", targetIndex: 2 },
  { time: "15 MINS", label: "Nangangawit na panga.", targetIndex: 7 },
  { time: "30 MINS", label: "Ang pagbitaw.", targetIndex: 2 },
];

interface SlideData {
  type: "cover" | "time" | "prompt" | "footer";
  topText?: string;
  bottomText?: string;
  title?: string;
  text?: string;
  count?: string;
  bgImage?: string;
  hasVerticalLine?: boolean;
  isBoldPrompt?: boolean;
  hasTopDivider?: boolean;
  hasBottomDivider?: boolean;
}

const SLIDES: SlideData[] = [
  /* Slide 1: Cover Page */
  {
    type: "cover",
    topText: "Bound by\nduty.",
    bottomText: "Gasping in\nnewfound\nfreedom.",
    bgImage: "/1.jpg", // Nakaturo sa public/1.jpg
  },
  /* Slide 2: Pace Selection */
  {
    type: "time",
    title: "Choose\nyour own\npace.",
  },
  /* Slides 3-11: Prompts */
  {
    type: "prompt",
    count: "1 / 9",
    text: "Carrying\nweight.\n\nThe panic\nof void.",
    hasTopDivider: true,
  },
  {
    type: "prompt",
    count: "2 / 9",
    text: "Sino o ano\nang iyong\nkinakapitan?",
    hasTopDivider: true,
  },
  {
    type: "prompt",
    count: "3 / 9",
    text: "Who needs\nto see you\nstrong?",
    hasTopDivider: true,
  },
  {
    type: "prompt",
    count: "4 / 9",
    text: "Bumigay\nlang ang\npilit mong\nkinakapitan.",
    hasVerticalLine: true,
  },
  {
    type: "prompt",
    count: "5 / 9",
    text: "Breathe\nnow without\nguilt or\npermission.",
    hasVerticalLine: true,
  },
  {
    type: "prompt",
    count: "6 / 9",
    text: "Ngawit\npanga.\n\nSikip dibdib.\n\nBigat\nbalikat.",
    hasVerticalLine: true,
  },
  {
    type: "prompt",
    count: "7 / 9",
    text: "Your breath\nis your first\nboundary.",
    hasBottomDivider: true,
  },
  {
    type: "prompt",
    count: "8 / 9",
    text: "Are\nboundaries\nsafe only\nwhen alone?",
    hasBottomDivider: true,
  },
  {
    type: "prompt",
    count: "9 / 9",
    text: "Kailan ka\nhuling\nhuminga\nnang\nmaluwag?",
    isBoldPrompt: true,
    hasBottomDivider: true,
  },
  /* Slide 12: End Slide */
  {
    type: "footer",
  },
];

export default function HumingaPage() {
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
    <main className="min-h-screen bg-[#f7f5f0] text-[#2c2c2c] flex flex-col justify-center items-center px-4 py-6 select-none font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap');
      `}</style>

      {/* Main Card Container */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-[360px] min-h-[640px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden transition-all bg-[#fbf9f5] text-[#2c2c2c]"
      >
        {/* COVER PAGE (Slide 1) - Displays public/1.jpg */}
        {currentSlide.type === "cover" && (
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${currentSlide.bgImage}')` }}
          >
            {/* Dark Overlay to make text legible over cover photo */}
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
          </div>
        )}

        {/* Top Header Microtext (Slides 3-11) */}
        {currentSlide.type === "prompt" && (
          <div className="w-full pt-8 px-8 z-10">
            {currentSlide.hasTopDivider && (
              <div className="w-full border-t border-[#e2dec9] mb-4" />
            )}
            <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#8e8880] tracking-wide">
              <span>Huminga</span>
              <span>{currentSlide.count}</span>
            </div>
          </div>
        )}

        {/* Content Placement Area */}
        <div className="flex-1 flex flex-col justify-center px-8 z-10 py-6 my-auto">
          {/* SLIDE 1: COVER (33px Bold & 30px Regular Poppins) */}
          {currentSlide.type === "cover" && (
            <div className="text-left space-y-8 relative z-10">
              <p className="font-['Poppins'] text-[33px] font-bold leading-tight text-white tracking-wide whitespace-pre-line">
                {currentSlide.topText}
              </p>
              <p className="font-['Poppins'] text-[30px] font-normal leading-tight text-white/95 whitespace-pre-line">
                {currentSlide.bottomText}
              </p>
            </div>
          )}

          {/* SLIDE 2: PACE SELECTION */}
          {currentSlide.type === "time" && (
            <div className="text-center space-y-10 my-auto">
              <h2 className="font-['Poppins'] text-[32px] font-bold leading-tight text-[#2c2c2c] whitespace-pre-line">
                {currentSlide.title}
              </h2>
              <div className="space-y-6 pt-2">
                {TIME_OPTIONS.map((opt) => (
                  <div key={opt.time} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setCurrentIndex(opt.targetIndex)}
                      className="font-['Poppins'] text-[22px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      {opt.time}
                    </button>
                    <p className="font-['Inter'] text-[20px] text-[#4a4a4a]">
                      {opt.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDES 3-11: PROMPTS */}
          {currentSlide.type === "prompt" && (
            <div className="text-left space-y-4 my-auto">
              <div
                className={`${
                  currentSlide.hasVerticalLine
                    ? "border-l-2 border-[#b0382b]/50 pl-5 my-2"
                    : ""
                }`}
              >
                <p
                  className={`font-['Poppins'] text-[27px] leading-[1.35] text-[#2c2c2c] whitespace-pre-line ${
                    currentSlide.isBoldPrompt ? "font-bold" : "font-normal"
                  }`}
                >
                  {currentSlide.text}
                </p>
              </div>
            </div>
          )}

          {/* SLIDE 12: END SLIDE */}
          {currentSlide.type === "footer" && (
            <div className="text-center space-y-12 my-auto">
              <div>
                <a
                  href="https://writeletterspostbox.substack.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] text-[22px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                >
                  GO DEEPER
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-['Poppins'] text-[22px] font-normal text-[#545454]">
                  Back to
                </p>
                <a
                  href="https://writeletterspostbox.substack.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Poppins'] text-[22px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                >
                  SEASON 1
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer Microtext (Slides 3-11) - CENTER ALIGNED */}
        {currentSlide.type === "prompt" && (
          <div className="w-full pb-6 px-8 z-10 text-center font-['Inter'] text-[12px] text-[#8e8880] leading-snug space-y-3">
            {currentSlide.hasBottomDivider && (
              <div className="w-full border-t border-[#e2dec9] mb-3" />
            )}
            <div>
              <p>© 2026 Light Works | Dom Sagaran</p>
              <a
                href="https://writeletterspostbox.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#b0382b] transition-colors inline-block mt-0.5"
              >
                writeletterspostbox.substack.com
              </a>
            </div>
          </div>
        )}

        {/* Minimalist Swipe Controls Footer */}
        <div
          className={`w-full py-3.5 px-6 border-t flex justify-between items-center font-['Inter'] text-[12px] z-10 ${
            currentSlide.type === "cover"
              ? "bg-black/60 border-white/20 text-white/80"
              : "bg-[#f2efe9]/60 border-[#e8e4db] text-[#8e8880]"
          }`}
        >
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
                  idx === currentIndex
                    ? "w-4 bg-[#b0382b]"
                    : currentSlide.type === "cover"
                    ? "w-1.5 bg-white/40"
                    : "w-1.5 bg-[#dcd9d0]"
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
