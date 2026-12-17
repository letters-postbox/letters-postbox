/* eslint-disable */
"use client";

import React, { useState } from "react";

const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";
const SUBSTACK_URL = "https://" + SUBSTACK_DOMAIN;

interface TimeOption {
  time: string;
  label: string;
  targetIndex: number;
}

const TIME_OPTIONS: TimeOption[] = [
  { time: "5 MINS", label: "May lalim.", targetIndex: 2 },
  { time: "15 MINS", label: "Matatag na\npagkaka-tayo.", targetIndex: 5 },
  { time: "30 MINS", label: "Ang pag-ugat.", targetIndex: 8 },
];

interface SlideData {
  type: "cover" | "time" | "prompt" | "footer";
  title?: string;
  text?: string;
  count?: string;
  hasVerticalLine?: boolean;
  isBoldPrompt?: boolean;
  hasTopDivider?: boolean;
  hasBottomDivider?: boolean;
}

const SLIDES: SlideData[] = [
  { type: "cover" },
  { type: "time", title: "Choose\nyour own\npace." },
  /* Territory 1: The Facade */
  { type: "prompt", count: "1 / 9", text: "Showing up, while\nbuilding yourself quietly.", hasTopDivider: true },
  { type: "prompt", count: "2 / 9", text: "Para sa iba?\nPara sa iyo?", hasTopDivider: true },
  { type: "prompt", count: "3 / 9", text: "For others or\nyour own peace?", hasTopDivider: true },
  /* Territory 2: The Framework */
  { type: "prompt", count: "4 / 9", text: "Tahimik na pag-ugat,\ntunay na pundasyon.", hasVerticalLine: true },
  { type: "prompt", count: "5 / 9", text: "Are you grounded\nfor what comes?", hasVerticalLine: true },
  { type: "prompt", count: "6 / 9", text: "Tuwid na likod.\nMatatag ang pagkakatayo.", hasVerticalLine: true },
  /* Territory 3: The Foundation */
  { type: "prompt", count: "7 / 9", text: "Slowly anchoring\nyourself in your truth.", hasBottomDivider: true },
  { type: "prompt", count: "8 / 9", text: "What remains\nwhen no one watches?", hasBottomDivider: true },
  { type: "prompt", count: "9 / 9", text: "Kailan ka huling\ntumindig para sa'yo?", isBoldPrompt: true, hasBottomDivider: true },
  { type: "footer" },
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
        {/* SLIDE 1: COVER IMAGE */}
        {currentSlide.type === "cover" ? (
          <div key="cover" className="relative w-full h-full flex flex-col justify-between overflow-hidden rounded-2xl animate-fade-in">
            <img
              src="/tumindig-cover.jpg"
              alt="Tumindig Cover"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          </div>
        ) : (
          <>
            {/* Top Header Microtext */}
            {currentSlide.type === "prompt" && (
              <div className="w-full pt-7 px-8 z-10">
                <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#8e8880] tracking-wide">
                  <span>Tumindig</span>
                  <span>{currentSlide.count}</span>
                </div>
              </div>
            )}

            {/* Content Area with Soft Fade-In Animation */}
            <div key={currentIndex} className="flex-1 flex flex-col justify-center px-8 z-10 py-4 my-auto animate-fade-in">
              {/* SLIDE 2: PACE SELECTION */}
              {currentSlide.type === "time" && (
                <div className="text-center space-y-7 my-auto">
                  <h2 className="font-['Poppins'] text-[27px] font-bold leading-tight text-[#2c2c2c] whitespace-pre-line">
                    {currentSlide.title}
                  </h2>
                  <div className="space-y-5 pt-1">
                    {TIME_OPTIONS.map((opt) => (
                      <div key={opt.time} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => setCurrentIndex(opt.targetIndex)}
                          className="font-['Poppins'] text-[19px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          {opt.time}
                        </button>
                        <p className="font-['Inter'] text-[16px] text-[#4a4a4a] whitespace-pre-line">
                          {opt.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDES 3-11: PROMPTS */}
              {currentSlide.type === "prompt" && (
                <div className="text-left space-y-3 my-auto">
                  <div
                    className={`${
                      currentSlide.hasTopDivider
                        ? "border-t border-[#dcd9d0] pt-4"
                        : currentSlide.hasVerticalLine
                        ? "border-l border-[#dcd9d0] pl-5 py-1"
                        : currentSlide.hasBottomDivider
                        ? "border-b border-[#dcd9d0] pb-4"
                        : ""
                    }`}
                  >
                    <p
                      className={`font-['Poppins'] text-[24px] sm:text-[25px] leading-[1.4] text-[#2c2c2c] whitespace-pre-line ${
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
          </>
        )}

        {/* Minimalist Controls */}
        <div
          className={`w-full py-3 px-6 border-t flex justify-between items-center font-['Inter'] text-[11px] z-10 ${
            currentSlide.type === "cover"
              ? "bg-black/60 border-white/20 text-white/80 absolute bottom-0 left-0 right-0"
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
2. 🌿 app/check-in/huminga/page.tsx
/* eslint-disable */
"use client";

import React, { useState } from "react";

const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";
const SUBSTACK_URL = "https://" + SUBSTACK_DOMAIN;

interface TimeOption {
  time: string;
  label: string;
  targetIndex: number;
}

const TIME_OPTIONS: TimeOption[] = [
  { time: "5 MINS", label: "May higpit.", targetIndex: 2 },
  { time: "15 MINS", label: "Nangangawit na panga.", targetIndex: 5 },
  { time: "30 MINS", label: "Ang pagbitaw.", targetIndex: 8 },
];

interface SlideData {
  type: "cover" | "time" | "prompt" | "footer";
  title?: string;
  text?: string;
  count?: string;
  hasVerticalLine?: boolean;
  isBoldPrompt?: boolean;
  hasTopDivider?: boolean;
  hasBottomDivider?: boolean;
}

const SLIDES: SlideData[] = [
  { type: "cover" },
  { type: "time", title: "Choose\nyour own\npace." },
  /* Territory 1: The Facade */
  { type: "prompt", count: "1 / 9", text: "Bound by duty.\nGasping for space.", hasTopDivider: true },
  { type: "prompt", count: "2 / 9", text: "Sino o ano\nang iyong kinakapitan?", hasTopDivider: true },
  { type: "prompt", count: "3 / 9", text: "Who needs to\nsee you strong?", hasTopDivider: true },
  /* Territory 2: The Framework */
  { type: "prompt", count: "4 / 9", text: "Bumigay lang\nang pilit mong kinakapitan.", hasVerticalLine: true },
  { type: "prompt", count: "5 / 9", text: "Breathe now\nwithout guilt or permission.", hasVerticalLine: true },
  { type: "prompt", count: "6 / 9", text: "Ngawit panga.\nSikip dibdib.\nBigat balikat.", hasVerticalLine: true },
  /* Territory 3: The Foundation */
  { type: "prompt", count: "7 / 9", text: "Your breath\nis your first boundary.", hasBottomDivider: true },
  { type: "prompt", count: "8 / 9", text: "Are boundaries\nsafe only when alone?", hasBottomDivider: true },
  { type: "prompt", count: "9 / 9", text: "Kailan ka huling\nhuminga nang maluwag?", isBoldPrompt: true, hasBottomDivider: true },
  { type: "footer" },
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

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-[350px] h-[80vh] max-h-[580px] min-h-[480px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden transition-all bg-[#fbf9f5] text-[#2c2c2c]"
      >
        {currentSlide.type === "cover" ? (
          <div key="cover" className="relative w-full h-full flex flex-col justify-between overflow-hidden rounded-2xl animate-fade-in">
            <img
              src="/huminga-cover.jpg"
              alt="Huminga Cover"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          </div>
        ) : (
          <>
            {currentSlide.type === "prompt" && (
              <div className="w-full pt-7 px-8 z-10">
                <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#8e8880] tracking-wide">
                  <span>Huminga</span>
                  <span>{currentSlide.count}</span>
                </div>
              </div>
            )}

            <div key={currentIndex} className="flex-1 flex flex-col justify-center px-8 z-10 py-4 my-auto animate-fade-in">
              {currentSlide.type === "time" && (
                <div className="text-center space-y-7 my-auto">
                  <h2 className="font-['Poppins'] text-[27px] font-bold leading-tight text-[#2c2c2c] whitespace-pre-line">
                    {currentSlide.title}
                  </h2>
                  <div className="space-y-5 pt-1">
                    {TIME_OPTIONS.map((opt) => (
                      <div key={opt.time} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => setCurrentIndex(opt.targetIndex)}
                          className="font-['Poppins'] text-[19px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          {opt.time}
                        </button>
                        <p className="font-['Inter'] text-[16px] text-[#4a4a4a] whitespace-pre-line">
                          {opt.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentSlide.type === "prompt" && (
                <div className="text-left space-y-3 my-auto">
                  <div
                    className={`${
                      currentSlide.hasTopDivider
                        ? "border-t border-[#dcd9d0] pt-4"
                        : currentSlide.hasVerticalLine
                        ? "border-l border-[#dcd9d0] pl-5 py-1"
                        : currentSlide.hasBottomDivider
                        ? "border-b border-[#dcd9d0] pb-4"
                        : ""
                    }`}
                  >
                    <p
                      className={`font-['Poppins'] text-[24px] sm:text-[25px] leading-[1.4] text-[#2c2c2c] whitespace-pre-line ${
                        currentSlide.isBoldPrompt ? "font-bold" : "font-normal"
                      }`}
                    >
                      {currentSlide.text}
                    </p>
                  </div>
                </div>
              )}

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
          </>
        )}

        <div
          className={`w-full py-3 px-6 border-t flex justify-between items-center font-['Inter'] text-[11px] z-10 ${
            currentSlide.type === "cover"
              ? "bg-black/60 border-white/20 text-white/80 absolute bottom-0 left-0 right-0"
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
3. 🌊 app/check-in/dumaloy/page.tsx
/* eslint-disable */
"use client";

import React, { useState } from "react";

const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";
const SUBSTACK_URL = "https://" + SUBSTACK_DOMAIN;

interface TimeOption {
  time: string;
  label: string;
  targetIndex: number;
}

const TIME_OPTIONS: TimeOption[] = [
  { time: "5 MINS", label: "Stuck forcing.", targetIndex: 2 },
  { time: "15 MINS", label: "Buhol sa sikmura.", targetIndex: 5 },
  { time: "30 MINS", label: "Ang pagluwag.", targetIndex: 8 },
];

interface SlideData {
  type: "cover" | "time" | "prompt" | "footer";
  title?: string;
  text?: string;
  count?: string;
  hasVerticalLine?: boolean;
  isBoldPrompt?: boolean;
  hasTopDivider?: boolean;
  hasBottomDivider?: boolean;
}

const SLIDES: SlideData[] = [
  { type: "cover" },
  { type: "time", title: "Choose\nyour own\npace." },
  /* Territory 1: The Facade */
  { type: "prompt", count: "1 / 9", text: "Stuck forcing.\nCan't force it anymore.", hasTopDivider: true },
  { type: "prompt", count: "2 / 9", text: "Dapat ganito, ganyan.\nPwersado bawat galaw.", hasTopDivider: true },
  { type: "prompt", count: "3 / 9", text: "Kanino mo pilit\npinapatunayan ang halaga?", hasTopDivider: true },
  /* Territory 2: The Framework */
  { type: "prompt", count: "4 / 9", text: "Hindi pagsuko\nng kontrol ang pagluwag.", hasVerticalLine: true },
  { type: "prompt", count: "5 / 9", text: "Is there room\nto be messy?", hasVerticalLine: true },
  { type: "prompt", count: "6 / 9", text: "Saan nagmumula\nang buhol sa sikmura?", hasVerticalLine: true },
  /* Territory 3: The Foundation */
  { type: "prompt", count: "7 / 9", text: "What if you\nmake a mess?", hasBottomDivider: true },
  { type: "prompt", count: "8 / 9", text: "Kailan ka huling\ndumaloy nang kusa?", hasBottomDivider: true },
  { type: "prompt", count: "9 / 9", text: "Ano ang gustong\ndumaloy sa'yo ngayon?", isBoldPrompt: true, hasBottomDivider: true },
  { type: "footer" },
];

export default function DumaloyPage() {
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

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-[350px] h-[80vh] max-h-[580px] min-h-[480px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden transition-all bg-[#fbf9f5] text-[#2c2c2c]"
      >
        {currentSlide.type === "cover" ? (
          <div key="cover" className="relative w-full h-full flex flex-col justify-between overflow-hidden rounded-2xl animate-fade-in">
            <img
              src="/dumaloy-cover.jpg"
              alt="Dumaloy Cover"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          </div>
        ) : (
          <>
            {currentSlide.type === "prompt" && (
              <div className="w-full pt-7 px-8 z-10">
                <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#8e8880] tracking-wide">
                  <span>Dumaloy</span>
                  <span>{currentSlide.count}</span>
                </div>
              </div>
            )}

            <div key={currentIndex} className="flex-1 flex flex-col justify-center px-8 z-10 py-4 my-auto animate-fade-in">
              {currentSlide.type === "time" && (
                <div className="text-center space-y-7 my-auto">
                  <h2 className="font-['Poppins'] text-[27px] font-bold leading-tight text-[#2c2c2c] whitespace-pre-line">
                    {currentSlide.title}
                  </h2>
                  <div className="space-y-5 pt-1">
                    {TIME_OPTIONS.map((opt) => (
                      <div key={opt.time} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => setCurrentIndex(opt.targetIndex)}
                          className="font-['Poppins'] text-[19px] font-bold text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          {opt.time}
                        </button>
                        <p className="font-['Inter'] text-[16px] text-[#4a4a4a] whitespace-pre-line">
                          {opt.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentSlide.type === "prompt" && (
                <div className="text-left space-y-3 my-auto">
                  <div
                    className={`${
                      currentSlide.hasTopDivider
                        ? "border-t border-[#dcd9d0] pt-4"
                        : currentSlide.hasVerticalLine
                        ? "border-l border-[#dcd9d0] pl-5 py-1"
                        : currentSlide.hasBottomDivider
                        ? "border-b border-[#dcd9d0] pb-4"
                        : ""
                    }`}
                  >
                    <p
                      className={`font-['Poppins'] text-[24px] sm:text-[25px] leading-[1.4] text-[#2c2c2c] whitespace-pre-line ${
                        currentSlide.isBoldPrompt ? "font-bold" : "font-normal"
                      }`}
                    >
                      {currentSlide.text}
                    </p>
                  </div>
                </div>
              )}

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
          </>
        )}

        <div
          className={`w-full py-3 px-6 border-t flex justify-between items-center font-['Inter'] text-[11px] z-10 ${
            currentSlide.type === "cover"
              ? "bg-black/60 border-white/20 text-white/80 absolute bottom-0 left-0 right-0"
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
