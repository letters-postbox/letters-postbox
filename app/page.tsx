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
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-12 md:py-20 selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
      {/* 1. Header Block */}
      <header className="max-w-lg mx-auto w-full text-center space-y-3 pt-2">
        <h1 className="font-poppins text-3xl md:text-4xl font-medium text-[#545454]">
          Hingang malalim.
        </h1>
        <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed">
          Pwede kang matulala, manahimik, at mag-iwan ng linya.
        </p>
      </header>

      {/* 2. Main Interaction Container */}
      <div className="max-w-lg mx-auto w-full my-auto py-8 space-y-8">
        {!isSubmitted ? (
          <div className="space-y-8">
            {/* Step 1: Unselected Category State */}
            {!activeRealm ? (
              <div className="space-y-6 text-center py-6">
                <p className="font-sans text-xs uppercase tracking-widest text-[#a39c93]">
                  Pumili ng konteksto ngayong araw
                </p>
                <div className="flex justify-center gap-3 font-sans text-sm">
                  {(Object.keys(REALM_LABELS) as Realm[]).map((realm) => (
                    <button
                      key={realm}
                      type="button"
                      onClick={() => setActiveRealm(realm)}
                      className="px-5 py-2.5 rounded-full border border-[#e2dfd7] text-[#545454] hover:border-[#b0382b] hover:text-[#b0382b] transition-all cursor-pointer font-medium bg-white shadow-2xs"
                    >
                      {REALM_LABELS[realm]}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Step 2: Selected Realm Badge & Focused Form */
              <div className="space-y-8 transition-all duration-300">
                {/* Active Category Badge */}
                <div className="flex justify-center items-center gap-2 font-sans text-xs">
                  <span className="text-[#a39c93]">Konteksto:</span>
                  <span className="font-semibold text-[#545454] bg-[#f2f0ea] px-3.5 py-1 rounded-full">
                    {REALM_LABELS[activeRealm]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveRealm(null)}
                    className="text-[#b0382b] hover:underline cursor-pointer ml-1 text-[11px]"
                  >
                    (Palitan)
                  </button>
                </div>

                {/* Threshold Pills */}
                <div className="flex justify-center gap-2 font-sans text-xs">
                  {THRESHOLD_LABELS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveThreshold(tab.id)}
                      className={`px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                        activeThreshold === tab.id
                          ? "bg-[#b0382b] text-white"
                          : "bg-[#f2f0ea] text-[#737373] hover:bg-[#e8e5de]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Prompt Focus Area */}
                {currentVignette && (
                  <div className="text-center space-y-3 pt-1">
                    <span className="block font-sans text-sm italic text-[#737373]">
                      “{currentVignette.couplet}”
                    </span>
                    <p className="font-poppins text-xl md:text-2xl font-medium text-[#545454] leading-snug max-w-md mx-auto">
                      {currentVignette.question}
                    </p>
                  </div>
                )}

                {/* Input & Action */}
                <form onSubmit={handleSubmit} className="space-y-6 pt-1">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Type here..."
                    rows={5}
                    className="w-full bg-white border border-[#e8e6e1] rounded-2xl p-5 text-base text-[#545454] placeholder-[#a39c93] focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-xs"
                  />

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!note.trim()}
                      className={`px-8 py-3 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 flex items-center gap-2 ${
                        note.trim()
                          ? "bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-xs"
                          : "bg-[#e8e5de] text-[#a8a197] cursor-not-allowed"
                      }`}
                    >
                      <span>Share it here</span>
                      <span>➔</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center space-y-6 py-12">
            <h2 className="font-poppins text-2xl md:text-3xl font-medium text-[#545454]">
              Received.
            </h2>
            <p className="font-sans text-sm text-[#737373] max-w-xs mx-auto leading-relaxed">
              Dahan-dahan. You may close this tab and return to your day.
            </p>
            <div>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-sans text-[#737373] hover:text-[#b0382b] underline underline-offset-4 transition-colors font-medium tracking-wide uppercase"
              >
                Drop another line
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Footer */}
      <footer className="max-w-lg mx-auto w-full text-center font-sans pt-6">
        <p className="text-xs tracking-widest uppercase font-semibold text-[#8c857b]">
          Letters.Postbox
        </p>
      </footer>
    </main>
  );
}
