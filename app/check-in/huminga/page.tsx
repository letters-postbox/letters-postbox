"use client";

import React, { useState, TouchEvent } from "react";
import { useParams } from "next/navigation";

type Threshold = "huminga" | "dumaloy" | "tumindig";

const DECKS: Record<Threshold, string[]> = {
  huminga: [
    "Bound by duty. Gasping for space.",
    "Sino o ano ang iyong kinakapitan?",
    "Who needs to see you strong?",
    "Bumigay lang ang pilit mong kinakapitan.",
    "Breathe now without guilt or permission.",
    "Ngawit panga. Sikip dibdib. Bigat balikat.",
    "Your breath is your first boundary.",
    "Are boundaries safe only when alone?",
    "Kailan ka huling huminga nang maluwag?",
  ],
  dumaloy: [
    "Stuck forcing. Can't force it anymore.",
    "Dapat ganito, ganyan. Pwersado bawat galaw.",
    "Kanino mo pilit pinapatunayan ang halaga?",
    "Hindi pagsuko ng kontrol ang pagluwag.",
    "Is there room to be messy?",
    "Saan nagmumula ang buhol sa sikmura?",
    "What if you make a mess?",
    "Kailan ka huling dumaloy nang kusa?",
    "Ano ang gustong dumaloy sa'yo ngayon?",
  ],
  tumindig: [
    "Showing up, while building yourself quietly.",
    "Para sa iba? Para sa iyo?",
    "For others or your own peace?",
    "Tahimik na pag-ugat, tunay na pundasyon.",
    "Are you grounded for what comes?",
    "Tuwid na likod. Matatag ang pagkakatayo.",
    "Slowly anchoring yourself in your truth.",
    "What remains when no one watches?",
    "Kailan ka huling tumindig para sa'yo?",
  ],
};

export default function CheckInPage() {
  const params = useParams();
  const thresholdParam = (params?.threshold as string)?.toLowerCase() as Threshold;
  const activeThreshold: Threshold = DECKS[thresholdParam] ? thresholdParam : "huminga";
  const slides = DECKS[activeThreshold];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: TouchEvent) => {
    setTouchStart(e.targetTouches.clientX);
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches.clientX;
    const diff = touchStart - touchEnd;

    if (diff > 40 && currentIndex < slides.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
    if (diff < -40 && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
    setTouchStart(null);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-center items-center px-4 py-8 select-none">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-sm bg-white border border-[#e8e6e1] rounded-2xl p-8 min-h-[380px] flex flex-col justify-between shadow-sm relative transition-all"
      >
        {/* Card Header */}
        <div className="flex justify-between items-center text-[11px] font-sans text-[#a39c93] tracking-widest pb-4 border-b border-[#f2f0eb]">
          <span className="capitalize font-medium text-[#737373]">{activeThreshold}</span>
          <span>{currentIndex + 1} / {slides.length}</span>
        </div>

        {/* Exact Slide Text */}
        <div className="py-12 flex items-center justify-center text-center my-auto">
          <p className="font-serif text-xl md:text-2xl text-[#545454] leading-relaxed">
            {"“"}{slides[currentIndex]}{"”"}
          </p>
        </div>

        {/* Micro Navigation */}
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
            {slides.map((_, idx) => (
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
            disabled={currentIndex === slides.length - 1}
            onClick={() => setCurrentIndex((prev) => Math.min(slides.length - 1, prev + 1))}
            className={`text-xs font-sans tracking-wide transition-colors ${
              currentIndex === slides.length - 1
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
