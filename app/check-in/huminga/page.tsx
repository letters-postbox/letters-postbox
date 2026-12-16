
"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Threshold = "huminga" | "dumaloy" | "tumindig";

interface SlideContent {
  territory: string;
  type: string;
  text: string;
  subtext?: string;
  hasAccentBar?: boolean;
}

interface VignetteData {
  title: string;
  couplet: string;
  coverImage: string;
  coverSubtitle: string;
  question: string;
  slides: SlideContent[];
}

const CHECKIN_DECKS: Record<Threshold, VignetteData> = {
  huminga: {
    title: "Huminga Sanctuary",
    couplet: "Bound by duty.\nGasping in newfound freedom.",
    coverImage: "/huminga-cover.jpg",
    coverSubtitle: "A quiet pause for boundaries & breath.",
    question: "What small weight did you set down today?",
    slides: [
      {
        territory: "Territory 1: The Facade",
        type: "1 / 9",
        text: "Carrying weight. The panic of void.",
        subtext: "Noticing the tension of holding everything together.",
      },
      {
        territory: "Territory 1: The Facade",
        type: "2 / 9",
        text: "Sino o ano ang iyong kinakapitan?",
        subtext: "Directly targeting attachment to carrying everything.",
      },
      {
        territory: "Territory 1: The Facade",
        type: "3 / 9",
        text: "Who needs to see you strong?",
        subtext: "Exposing the pressure to remain unyielding.",
      },
      {
        territory: "Territory 2: The Framework",
        type: "4 / 9",
        text: "Bumigay lang ang pilit mong kinakapitan.",
        subtext: "Giving permission to release forced control.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 2: The Framework",
        type: "5 / 9",
        text: "Breathe now without guilt or permission.",
        subtext: "A somatic antidote to caretaker guilt.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 2: The Framework",
        type: "6 / 9",
        text: "Ngawit panga. Sikip dibdib. Bigat balikat.",
        subtext: "Noticing physical tension points in the body.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 3: The Foundation",
        type: "7 / 9",
        text: "Your breath is your first boundary.",
        subtext: "Reclaiming internal space starting with rhythm.",
      },
      {
        territory: "Territory 3: The Foundation",
        type: "8 / 9",
        text: "Are boundaries safe only when alone?",
        subtext: "Examining safety when holding your ground.",
      },
      {
        territory: "Territory 3: The Foundation",
        type: "9 / 9",
        text: "Kailan ka huling huminga nang maluwag?",
        subtext: "The core anchor prompt.",
      },
    ],
  },
  dumaloy: {
    title: "Dumaloy Sanctuary",
    couplet: "Hands in the clay.\nShaping without forcing.",
    coverImage: "/dumaloy-cover.jpg",
    coverSubtitle: "A quiet pause for surrender & unforced rhythm.",
    question: "What small, imperfect step did you take today?",
    slides: [
      {
        territory: "Territory 1: The Facade",
        type: "1 / 9",
        text: "Stuck forcing. Can't force it anymore.",
        subtext: "Noticing exhaustion from constant control.",
      },
      {
        territory: "Territory 1: The Facade",
        type: "2 / 9",
        text: "Dapat ganito, ganyan. Pwersado bawat galaw.",
        subtext: "Noticing where perfectionism creates friction.",
      },
      {
        territory: "Territory 1: The Facade",
        type: "3 / 9",
        text: "Kanino mo pilit pinapatunayan ang halaga?",
        subtext: "Examining external validation patterns.",
      },
      {
        territory: "Territory 2: The Framework",
        type: "4 / 9",
        text: "Hindi pagsuko ng kontrol ang pagluwag.",
        subtext: "Re-framing surrender as ease, not defeat.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 2: The Framework",
        type: "5 / 9",
        text: "Is there room to be messy?",
        subtext: "Allowing space for unpolished momentum.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 2: The Framework",
        type: "6 / 9",
        text: "Saan nagmumula ang buhol sa sikmura?",
        subtext: "Locating stomach tension and anxiety.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 3: The Foundation",
        type: "7 / 9",
        text: "What if you make a mess?",
        subtext: "Releasing fear of imperfect outcomes.",
      },
      {
        territory: "Territory 3: The Foundation",
        type: "8 / 9",
        text: "Kailan ka huling dumaloy nang kusa?",
        subtext: "Tracing natural, unforced momentum.",
      },
      {
        territory: "Territory 3: The Foundation",
        type: "9 / 9",
        text: "Ano ang gustong dumaloy sa 'yo ngayon?",
        subtext: "The core anchor prompt.",
      },
    ],
  },
  tumindig: {
    title: "Tumindig Sanctuary",
    couplet: "Roots in the dark.\nAnchoring deep beneath the surface.",
    coverImage: "/tumindig-cover.jpg",
    coverSubtitle: "A quiet pause for quiet strength & sovereignty.",
    question: "What quiet boundary did you hold today?",
    slides: [
      {
        territory: "Territory 1: The Facade",
        type: "1 / 9",
        text: "Showing up, while building yourself quietly.",
        subtext: "Unseen effort and silent grounding.",
      },
      {
        territory: "Territory 1: The Facade",
        type: "2 / 9",
        text: "Para sa iba? Para sa iyo?",
        subtext: "Auditing where your vitality is actually spent.",
      },
      {
        territory: "Territory 1: The Facade",
        type: "3 / 9",
        text: "For others or your own peace?",
        subtext: "Clarifying motives behind staying firm.",
      },
      {
        territory: "Territory 2: The Framework",
        type: "4 / 9",
        text: "Tahimik na pag-ugat, tunay na pundasyon.",
        subtext: "Anchoring self-worth in unseen progress.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 2: The Framework",
        type: "5 / 9",
        text: "Are you grounded for what comes?",
        subtext: "Checking root depth and resilience.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 2: The Framework",
        type: "6 / 9",
        text: "Tuwid na likod. Matatag ang pagkakatayo.",
        subtext: "Aligning physical posture and spine.",
        hasAccentBar: true,
      },
      {
        territory: "Territory 3: The Foundation",
        type: "7 / 9",
        text: "Slowly anchoring yourself in your truth.",
        subtext: "Reclaiming internal sovereignty quietly.",
      },
      {
        territory: "Territory 3: The Foundation",
        type: "8 / 9",
        text: "What remains when no one watches?",
        subtext: "Testing quiet strength and authenticity.",
      },
      {
        territory: "Territory 3: The Foundation",
        type: "9 / 9",
        text: "Kailan ka huling tumindig para sa 'yo?",
        subtext: "The core anchor prompt.",
      },
    ],
  },
};

export default function CheckInPage() {
  const params = useParams();
  const router = useRouter();

  const thresholdParam = (params?.threshold as string)?.toLowerCase() as Threshold;
  const activeThreshold: Threshold = CHECKIN_DECKS[thresholdParam] ? thresholdParam : "huminga";

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0); // 0 = Cover, 1 = Pace, 2..10 = 1..9, 11 = Outro
  const [selectedPace, setSelectedPace] = useState<"5" | "15" | "30">("30");

  const currentDeck = CHECKIN_DECKS[activeThreshold];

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

      {/* Header */}
      <header className="max-w-md mx-auto w-full text-center space-y-3 pt-2">
        <a
          href="https://writeletterspostbox.substack.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[11px] tracking-widest text-[#b0382b] hover:opacity-80 transition-opacity uppercase font-medium inline-block"
        >
          letters.postbox
        </a>
        <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454] capitalize">
          {activeThreshold} Check-In
        </h1>
      </header>

      {/* Main Deck Container */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        <div className="w-full bg-white border border-[#e8e6e1] rounded-2xl p-6 min-h-[320px] flex flex-col justify-between shadow-sm relative transition-all">
          
          {/* Top Bar Header */}
          <div className="flex justify-between items-center text-[10px] font-sans text-[#a39c93] uppercase tracking-widest pb-3 border-b border-[#f2f0eb]">
            <span className="capitalize font-medium text-[#737373]">
              {activeThreshold}
            </span>
            <span>
              {currentSlideIndex === 0
                ? "Cover"
                : currentSlideIndex === 1
                ? "Pace"
                : currentSlideIndex === 11
                ? "Outro"
                : `${currentSlideIndex - 1} / 9`}
            </span>
          </div>

          {/* Card Content */}
          <div className="py-6 flex flex-col justify-center items-center my-auto space-y-4">
            {currentSlideIndex === 0 ? (
              /* Slide 1: Cover Image & Couplet */
              <div className="animate-soft-fade space-y-4 w-full flex flex-col items-center">
                <div className="w-full max-h-44 rounded-xl overflow-hidden bg-[#faf9f6] flex items-center justify-center border border-[#e8e6e1]">
                  <img
                    src={currentDeck.coverImage}
                    alt={`${activeThreshold} cover`}
                    className="w-full h-full object-cover max-h-44"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                </div>
                <div className="space-y-1 text-center">
                  <p className="font-serif text-base md:text-lg italic text-[#545454] whitespace-pre-line leading-relaxed">
                    {"“"}{currentDeck.couplet}{"”"}
                  </p>
                  <p className="font-sans text-xs text-[#a39c93]">
                    {currentDeck.coverSubtitle}
                  </p>
                </div>
              </div>
            ) : currentSlideIndex === 1 ? (
              /* Slide 2: Pace Selection */
              <div className="animate-soft-fade space-y-5 w-full py-2 text-center">
                <h3 className="font-serif text-xl text-[#545454]">
                  Choose your own pace.
                </h3>

                <div className="flex flex-col gap-3 w-full max-w-xs mx-auto text-left font-sans text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPace("5");
                      setCurrentSlideIndex(2);
                    }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                      selectedPace === "5"
                        ? "border-[#b0382b] bg-[#b0382b]/5 text-[#545454]"
                        : "border-[#e8e6e1] text-[#737373] hover:border-[#a39c93]"
                    }`}
                  >
                    <span className="font-medium">5 MINS</span>
                    <span className="text-[#a39c93] italic">May higpit.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPace("15");
                      setCurrentSlideIndex(2);
                    }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                      selectedPace === "15"
                        ? "border-[#b0382b] bg-[#b0382b]/5 text-[#545454]"
                        : "border-[#e8e6e1] text-[#737373] hover:border-[#a39c93]"
                    }`}
                  >
                    <span className="font-medium">15 MINS</span>
                    <span className="text-[#a39c93] italic">Nangangawit na panga.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPace("30");
                      setCurrentSlideIndex(2);
                    }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                      selectedPace === "30"
                        ? "border-[#b0382b] bg-[#b0382b]/5 text-[#545454]"
                        : "border-[#e8e6e1] text-[#737373] hover:border-[#a39c93]"
                    }`}
                  >
                    <span className="font-medium">30 MINS</span>
                    <span className="text-[#a39c93] italic">Ang pagbitaw.</span>
                  </button>
                </div>
              </div>
            ) : currentSlideIndex >= 2 && currentSlideIndex <= 10 ? (
              /* Slides 3 to 11 (Diagnostic Audits 1/9 to 9/9) */
              <div
                key={currentSlideIndex}
                className={`animate-soft-fade space-y-3 px-3 py-2 w-full text-center ${
                  currentDeck.slides[currentSlideIndex - 2]?.hasAccentBar
                    ? "border-l-2 border-[#b0382b] pl-4 text-left"
                    : ""
                }`}
              >
                <p className="text-[10px] font-sans text-[#b0382b] tracking-wider uppercase font-medium">
                  {currentDeck.slides[currentSlideIndex - 2]?.territory}
                </p>
                <p className="font-serif text-lg md:text-xl text-[#545454] leading-relaxed">
                  {"“"}{currentDeck.slides[currentSlideIndex - 2]?.text}{"”"}
                </p>
                {currentDeck.slides[currentSlideIndex - 2]?.subtext && (
                  <p className="font-sans text-xs text-[#a39c93] italic pt-1">
                    {currentDeck.slides[currentSlideIndex - 2]?.subtext}
                  </p>
                )}
              </div>
            ) : (
              /* Slide 12: Outro Screen */
              <div className="animate-soft-fade space-y-5 text-center py-4">
                <div className="space-y-2">
                  <p className="font-serif text-lg text-[#545454]">
                    Ready to set down your note?
                  </p>
                  <p className="font-sans text-xs text-[#a39c93] max-w-xs mx-auto">
                    You've checked your space. Leave your quiet line in our shared postbox.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => router.push(`/write?threshold=${activeThreshold}`)}
                    className="px-7 py-3 rounded-full bg-[#b0382b] text-white hover:bg-[#962e23] font-sans text-xs tracking-wide font-medium transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    Write to Postbox →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Deck Controls */}
          <div className="flex justify-between items-center pt-3 border-t border-[#f2f0eb]">
            <button
              type="button"
              disabled={currentSlideIndex === 0}
              onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
              className={`text-xs font-sans tracking-wide cursor-pointer transition-colors ${
                currentSlideIndex === 0
                  ? "text-[#e8e6e1] cursor-not-allowed"
                  : "text-[#a39c93] hover:text-[#545454]"
              }`}
            >
              ← Prev
            </button>

            <button
              type="button"
              onClick={() => router.push(`/write?threshold=${activeThreshold}`)}
              className="font-sans text-xs text-[#b0382b] hover:underline font-medium tracking-wide cursor-pointer"
            >
              Skip to Write
            </button>

            <button
              type="button"
              disabled={currentSlideIndex === 11}
              onClick={() => setCurrentSlideIndex((prev) => Math.min(11, prev + 1))}
              className={`text-xs font-sans tracking-wide cursor-pointer transition-colors ${
                currentSlideIndex === 11
                  ? "text-[#e8e6e1] cursor-not-allowed"
                  : "text-[#a39c93] hover:text-[#545454]"
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center pt-4 pb-4 max-w-md mx-auto w-full">
        <a
          href="/"
          className="text-xs font-sans text-[#a39c93] hover:text-[#b0382b] transition-colors font-medium tracking-wide inline-flex items-center gap-1.5"
        >
          <span>←</span>
          <span>Home</span>
        </a>
      </footer>
    </main>
  );
}
