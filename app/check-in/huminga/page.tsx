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

const SLIDES = [
  { type: "cover", topText: "Bound by duty.", bottomText: "Gasping in newfound freedom." },
  { type: "time", title: "Choose your own pace." },
  { type: "prompt", text: "Carrying weight.\n\nThe panic of void." },
  { type: "prompt", text: "Sino o ano\n\nang iyong kinakapitan?" },
  { type: "prompt", text: "Who needs\nto see you strong?" },
  { type: "prompt", text: "Bumigay lang\nang pilit mong kinakapitan." },
  { type: "prompt", text: "Breathe now\nwithout guilt or permission." },
  { type: "prompt", text: "Ngawit panga.\nSikip dibdib.\nBigat balikat." },
  { type: "prompt", text: "Your breath\nis your first boundary." },
  { type: "prompt", text: "Are boundaries\nsafe only when alone?" },
  { type: "prompt", text: "Kailan ka huling\nhuminga nang maluwag?" },
  { type: "footer", title: "GO DEEPER", linkText: "Back to SEASON 1", linkUrl: "https://writeletterspostbox.substack.com/" },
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
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap"
      />
      <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-center items-center px-4 py-8 select-none">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="w-full max-w-sm bg-white border border-[#e8e6e1] rounded-2xl p-6 min-h-[460px] flex flex-col justify-between shadow-sm relative transition-all"
        >
          {/* Top Microtext (12px Inter) */}
          <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#a39c93] tracking-widest pb-3 border-b border-[#f2f0eb]">
            <span className="uppercase font-semibold text-[#b0382b]">Huminga</span>
            <span>{currentIndex + 1} / {SLIDES.length}</span>
          </div>

          {/* Spatial Placement Content Area */}
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 my-auto">
            {currentSlide.type === "cover" && (
              <div className="space-y-6">
                <p className="font-['Poppins'] text-[22px] font-bold text-[#545454] leading-snug">
                  {currentSlide.topText}
                </p>
                <p className="font-['Poppins'] text-[30px] font-normal text-[#545454] leading-tight">
                  {currentSlide.bottomText}
                </p>
              </div>
            )}

            {currentSlide.type === "time" && (
              <div className="w-full space-y-6">
                <h2 className="font-['Poppins'] text-[32px] font-semibold text-[#545454] leading-tight">
                  {currentSlide.title}
                </h2>
                <div className="space-y-4 w-full max-w-xs mx-auto pt-2">
                  {TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.time}
                      type="button"
                      onClick={() => setCurrentIndex(opt.targetIndex)}
                      className="w-full py-3.5 px-5 rounded-xl border border-[#e8e6e1] hover:border-[#b0382b] bg-[#faf9f6] hover:bg-white transition-all flex justify-between items-center text-left group cursor-pointer"
                    >
                      <span className="font-['Poppins'] text-[22px] font-semibold text-[#b0382b] group-hover:scale-105 transition-transform">
                        {opt.time}
                      </span>
                      <span className="font-['Inter'] text-[20px] text-[#737373]">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentSlide.type === "prompt" && (
              <p className="font-['Poppins'] text-[27px] font-normal text-[#545454] leading-snug whitespace-pre-line px-2">
                {currentSlide.text}
              </p>
            )}

            {currentSlide.type === "footer" && (
              <div className="space-y-6 py-4">
                <h3 className="font-['Poppins'] text-[22px] font-bold text-[#545454] tracking-wider uppercase">
                  {currentSlide.title}
                </h3>
                <div>
                  <a
                    href={currentSlide.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-['Poppins'] text-[22px] font-normal text-[#b0382b] underline underline-offset-8 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                  >
                    {currentSlide.linkText} →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Light Works Micro Footer (12px Inter) */}
          <div className="flex justify-between items-center pt-3 border-t border-[#f2f0eb] font-['Inter'] text-[12px]">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className={`transition-colors ${
                currentIndex === 0
                  ? "opacity-20 cursor-not-allowed text-[#a39c93]"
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
              className={`transition-colors ${
                currentIndex === SLIDES.length - 1
                  ? "opacity-20 cursor-not-allowed text-[#a39c93]"
                  : "text-[#a39c93] hover:text-[#545454] cursor-pointer"
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
🌊 2. app/check-in/dumaloy/page.tsx
"use client";

import React, { useState } from "react";

interface TimeOption {
  time: string;
  label: string;
  targetIndex: number;
}

const TIME_OPTIONS: TimeOption[] = [
  { time: "5 MINS", label: "Pwersado bawat galaw.", targetIndex: 2 },
  { time: "15 MINS", label: "Buhol sa sikmura.", targetIndex: 7 },
  { time: "30 MINS", label: "Pagluwag at kusa.", targetIndex: 2 },
];

const SLIDES = [
  { type: "cover", topText: "Hands in the clay.", bottomText: "Shaping without forcing." },
  { type: "time", title: "Choose your own pace." },
  { type: "prompt", text: "Stuck forcing.\n\nCan't force it anymore." },
  { type: "prompt", text: "Dapat ganito, ganyan.\n\nPwersado bawat galaw." },
  { type: "prompt", text: "Kanino mo pilit\n\npinapatunayan ang halaga?" },
  { type: "prompt", text: "Hindi pagsuko ng kontrol\n\nang pagluwag." },
  { type: "prompt", text: "Is there room\n\nto be messy?" },
  { type: "prompt", text: "Saan nagmumula\n\nang buhol sa sikmura?" },
  { type: "prompt", text: "What if you\n\nmake a mess?" },
  { type: "prompt", text: "Kailan ka huling\n\ndumaloy nang kusa?" },
  { type: "prompt", text: "Ano ang gustong\n\ndumaloy sa'yo ngayon?" },
  { type: "footer", title: "GO DEEPER", linkText: "Back to SEASON 1", linkUrl: "https://writeletterspostbox.substack.com/" },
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
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap"
      />
      <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-center items-center px-4 py-8 select-none">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="w-full max-w-sm bg-white border border-[#e8e6e1] rounded-2xl p-6 min-h-[460px] flex flex-col justify-between shadow-sm relative transition-all"
        >
          {/* Top Microtext (12px Inter) */}
          <div className="flex justify-between items-center font-['Inter'] text-[12px] text-[#a39c93] tracking-widest pb-3 border-b border-[#f2f0eb]">
            <span className="uppercase font-semibold text-[#b0382b]">Dumaloy</span>
            <span>{currentIndex + 1} / {SLIDES.length}</span>
          </div>

          {/* Spatial Placement Content Area */}
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 my-auto">
            {currentSlide.type === "cover" && (
              <div className="space-y-6">
                <p className="font-['Poppins'] text-[22px] font-bold text-[#545454] leading-snug">
                  {currentSlide.topText}
                </p>
                <p className="font-['Poppins'] text-[30px] font-normal text-[#545454] leading-tight">
                  {currentSlide.bottomText}
                </p>
              </div>
            )}

            {currentSlide.type === "time" && (
              <div className="w-full space-y-6">
                <h2 className="font-['Poppins'] text-[32px] font-semibold text-[#545454] leading-tight">
                  {currentSlide.title}
                </h2>
                <div className="space-y-4 w-full max-w-xs mx-auto pt-2">
                  {TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.time}
                      type="button"
                      onClick={() => setCurrentIndex(opt.targetIndex)}
                      className="w-full py-3.5 px-5 rounded-xl border border-[#e8e6e1] hover:border-[#b0382b] bg-[#faf9f6] hover:bg-white transition-all flex justify-between items-center text-left group cursor-pointer"
                    >
                      <span className="font-['Poppins'] text-[22px] font-semibold text-[#b0382b] group-hover:scale-105 transition-transform">
                        {opt.time}
                      </span>
                      <span className="font-['Inter'] text-[20px] text-[#737373]">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentSlide.type === "prompt" && (
              <p className="font-['Poppins'] text-[27px] font-normal text-[#545454] leading-snug whitespace-pre-line px-2">
                {currentSlide.text}
              </p>
            )}

            {currentSlide.type === "footer" && (
              <div className="space-y-6 py-4">
                <h3 className="font-['Poppins'] text-[22px] font-bold text-[#545454] tracking-wider uppercase">
                  {currentSlide.title}
                </h3>
                <div>
                  <a
                    href={currentSlide.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-['Poppins'] text-[22px] font-normal text-[#b0382b] underline underline-offset-8 hover:opacity-80 transition-opacity cursor-pointer inline-block"
                  >
                    {currentSlide.linkText} →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Light Works Micro Footer (12px Inter) */}
          <div className="flex justify-between items-center pt-3 border-t border-[#f2f0eb] font-['Inter'] text-[12px]">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className={`transition-colors ${
                currentIndex === 0
                  ? "opacity-20 cursor-not-allowed text-[#a39c93]"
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
              className={`transition-colors ${
                currentIndex === SLIDES.length - 1
                  ? "opacity-20 cursor-not-allowed text-[#a39c93]"
                  : "text-[#a39c93] hover:text-[#545454] cursor-pointer"
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
