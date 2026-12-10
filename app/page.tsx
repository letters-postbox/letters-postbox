"use client";

import React, { useState } from "react";

type Realm = "corporate" | "family" | "relationships";
type Threshold = "huminga" | "dumaloy" | "tumindig";

interface VignetteData {
  vignetteTitle: string;
  couplet: string;
  question: string;
}

const VIGNETTE_MATRIX: Record<Realm, Record<Threshold, VignetteData>> = {
  corporate: {
    huminga: {
      vignetteTitle: "Resignation_FINAL.docx",
      couplet: "Kumakapit sa nakasanayan, takot sa sariling kalayaan.",
      question: "What small weight did you set down today?",
    },
    dumaloy: {
      vignetteTitle: "3 AM Jobstreet Panic",
      couplet: "’Di mapakali sa gitna ng gabi—pagod sa ’di pa naman nangyayari.",
      question: "What small, imperfect step did you take today?",
    },
    tumindig: {
      vignetteTitle: "Tocino Patiently Waits",
      couplet: "Trabaho’y ayaw bitawan, sarili’y pinagkakaitan.",
      question: "What quiet boundary did you hold today?",
    },
  },
  family: {
    huminga: {
      vignetteTitle: "Clean As You Go",
      couplet: "Sinasalo bawat gulo, ginhawa’y ’di mabuo.",
      question: "What small weight did you set down today?",
    },
    dumaloy: {
      vignetteTitle: "Barbara was here '06",
      couplet: "Pilit kinukuskos ang mantsa, hanap ay sariling halaga.",
      question: "What small, imperfect step did you take today?",
    },
    tumindig: {
      vignetteTitle: "Check. Check. Check.",
      couplet: "Inaako ang kaayusan—sarili’y nakakalimutan.",
      question: "What quiet boundary did you hold today?",
    },
  },
  relationships: {
    huminga: {
      vignetteTitle: "Polka Dots",
      couplet: "Sarili’y pinagkakasya—ayon sa hugis ng iba.",
      question: "What small weight did you set down today?",
    },
    dumaloy: {
      vignetteTitle: "Extra Ordinary",
      couplet: "Nagpapakitang-tao, takot maging totoo.",
      question: "What small, imperfect step did you take today?",
    },
    tumindig: {
      vignetteTitle: "Stranger On My Shoulder",
      couplet: "Pinapasan ang bigat—’wag lang gumuho lahat.",
      question: "What quiet boundary did you hold today?",
    },
  },
};

const REALM_LABELS: Record<Realm, string> = {
  corporate: "Work",
  family: "Family",
  relationships: "Relationships",
};

const THRESHOLD_LABELS: { id: Threshold; label: string }[] = [
  { id: "huminga", label: "Huminga" },
  { id: "dumaloy", label: "Dumaloy" },
  { id: "tumindig", label: "Tumindig" },
];

export default function PostboxPage() {
  const [activeRealm, setActiveRealm] = useState<Realm | null>(null);
  const [activeThreshold, setActiveThreshold] = useState<Threshold>("huminga");
  const [note, setNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentVignette = activeRealm
    ? VIGNETTE_MATRIX[activeRealm][activeThreshold]
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setNote("");
    setIsSubmitted(false);
    setActiveRealm(null);
    setActiveThreshold("huminga");
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-10 md:py-16 selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
      {/* Import Substack's Classic Lora Font & Custom Keyframe Entrance */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..600;1,400..600&display=swap');
        
        .font-lora {
          font-family: 'Lora', serif;
        }

        @keyframes softEntrance {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-soft-fade {
          animation: softEntrance 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* 1. Header Block */}
      <header className="max-w-md mx-auto w-full text-center space-y-3 pt-2">
        {!activeRealm ? (
          <div key="home-header" className="animate-soft-fade space-y-2">
            {/* Lora Font (Exact Match with Substack Classic Theme) */}
            <h1 className="font-lora text-3xl md:text-4xl font-normal text-[#545454]">
              Hingang malalim.
            </h1>
            <p className="font-sans text-base md:text-lg text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              Pwede kang matulala, manahimik, at mag-iwan ng linya.
            </p>
          </div>
        ) : (
          <div key="realm-header" className="animate-soft-fade">
            <h1 className="font-poppins text-3xl md:text-4xl font-medium text-[#545454]">
              {REALM_LABELS[activeRealm]}
            </h1>
          </div>
        )}
      </header>

      {/* 2. Main Interaction Area */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        {!isSubmitted ? (
          <div>
            {!activeRealm ? (
              /* Step 1: Lora Font for Home Categories (Substack Classic Match) */
              <div
                key="home-categories"
                className="animate-soft-fade flex flex-col items-center gap-5 md:gap-6 font-lora text-xl md:text-2xl py-8 w-full max-w-xs mx-auto text-center"
              >
                {(Object.keys(REALM_LABELS) as Realm[]).map((realm) => (
                  <button
                    key={realm}
                    type="button"
                    onClick={() => setActiveRealm(realm)}
                    className="text-[#737373] [@media(hover:hover)]:hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-200 cursor-pointer font-normal tracking-wide touch-manipulation select-none"
                  >
                    {REALM_LABELS[realm]}
                  </button>
                ))}
              </div>
            ) : (
              /* Step 2: Focused Form View (Poppins / Inter) */
              <div
                key={activeRealm}
                className="animate-soft-fade space-y-6"
              >
                {/* Threshold Pills */}
                <div className="flex justify-center gap-2 font-sans text-xs">
                  {THRESHOLD_LABELS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveThreshold(tab.id)}
                      className={`px-4 py-1.5 rounded-full transition-all duration-300 cursor-pointer touch-manipulation select-none ${
                        activeThreshold === tab.id
                          ? "bg-[#b0382b] text-white font-medium"
                          : "bg-[#f2f0ea] text-[#737373] [@media(hover:hover)]:hover:bg-[#e8e5de]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Dynamic Prompt Block */}
                {currentVignette && (
                  <div
                    key={`${activeRealm}-${activeThreshold}`}
                    className="animate-soft-fade text-center space-y-4 pt-2 pb-1"
                  >
                    <p className="font-sans text-sm md:text-base italic text-[#737373] leading-relaxed max-w-sm mx-auto">
                      “{currentVignette.couplet}”
                    </p>
                    <p className="font-poppins text-xl md:text-2xl font-medium text-[#545454] leading-snug pt-1">
                      {currentVignette.question}
                    </p>
                  </div>
                )}

                {/* Textarea Form */}
                <form onSubmit={handleSubmit} className="space-y-4 pt-1">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Write here..."
                    rows={5}
                    className="w-full bg-white border border-[#e8e6e1] rounded-xl p-4 text-sm md:text-base text-[#545454] placeholder-[#a39c93] placeholder:italic focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-2xs"
                  />

                  {/* Left-Aligned Back Button & Right Action Button */}
                  <div className="flex justify-between items-center w-full pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveRealm(null)}
                      className="font-sans text-xs text-[#a39c93] [@media(hover:hover)]:hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-300 cursor-pointer inline-flex items-center gap-1 tracking-wide touch-manipulation select-none"
                    >
                      <span>←</span>
                      <span>Back to home</span>
                    </button>

                    <button
                      type="submit"
                      disabled={!note.trim()}
                      className={`px-6 py-2.5 rounded-full font-sans text-[11px] tracking-wider uppercase font-semibold transition-all duration-300 touch-manipulation select-none ${
                        note.trim()
                          ? "bg-[#b0382b] text-white [@media(hover:hover)]:hover:bg-[#962e23] cursor-pointer shadow-2xs"
                          : "bg-[#e8e5de] text-[#a8a197] cursor-not-allowed"
                      }`}
                    >
                      Leave it here
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="animate-soft-fade text-center space-y-5 py-8">
            <h2 className="font-poppins text-2xl font-medium text-[#545454]">
              Received.
            </h2>
            <p className="font-sans text-sm text-[#737373] max-w-xs mx-auto leading-relaxed">
              Dahan-dahan. You may close this tab and return to your day.
            </p>
            <div>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-sans text-[#737373] [@media(hover:hover)]:hover:text-[#b0382b] underline underline-offset-4 transition-colors duration-300 font-medium tracking-wide uppercase touch-manipulation select-none"
              >
                Drop another line
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Micro-Footer */}
      <footer className="text-center pt-4 pb-2">
        <a
          href="https://writeletterspostbox.substack.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[11px] tracking-widest text-[#a39c93] [@media(hover:hover)]:hover:text-[#b0382b] transition-colors duration-300 uppercase font-medium inline-block opacity-75 [@media(hover:hover)]:hover:opacity-100 touch-manipulation"
        >
          letters.postbox
        </a>
      </footer>
    </main>
  );
}
