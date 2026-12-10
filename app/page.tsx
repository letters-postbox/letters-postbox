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

const REALM_LABELS: { id: Realm; label: string }[] = [
  { id: "corporate", label: "Work" },
  { id: "family", label: "Family" },
  { id: "relationships", label: "Relationships" },
];

const THRESHOLD_LABELS: { id: Threshold; label: string }[] = [
  { id: "huminga", label: "Huminga" },
  { id: "dumaloy", label: "Dumaloy" },
  { id: "tumindig", label: "Tumindig" },
];

export default function PostboxPage() {
  const [activeRealm, setActiveRealm] = useState<Realm>("corporate");
  const [activeThreshold, setActiveThreshold] = useState<Threshold>("huminga");
  const [note, setNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentVignette = VIGNETTE_MATRIX[activeRealm][activeThreshold];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setNote("");
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-16 md:py-24 selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
      {/* 1. Header Block */}
      <header className="max-w-lg mx-auto w-full text-center space-y-3">
        <p className="font-sans text-xs tracking-widest uppercase text-[#737373]">
          Letters.Postbox
        </p>
        <h1 className="font-poppins text-2xl md:text-3xl font-medium text-[#545454]">
          Hingang malalim.
        </h1>
        <p className="font-sans text-sm text-[#737373] leading-relaxed">
          Pwede kang matulala, manahimik, at mag-iwan ng linya.
        </p>
      </header>

      {/* 2. Main Interaction Container */}
      <div className="max-w-lg mx-auto w-full my-auto py-12 space-y-10">
        {!isSubmitted ? (
          <div className="space-y-10">
            {/* Context Switchers: Minimal Text Line */}
            <div className="space-y-4 text-center">
              {/* Realm Selector */}
              <div className="flex justify-center gap-6 font-sans text-xs tracking-wide">
                {REALM_LABELS.map((realm) => (
                  <button
                    key={realm.id}
                    type="button"
                    onClick={() => setActiveRealm(realm.id)}
                    className={`transition-colors cursor-pointer pb-1 ${
                      activeRealm === realm.id
                        ? "text-[#545454] font-medium border-b border-[#545454]"
                        : "text-[#a39c93] hover:text-[#737373]"
                    }`}
                  >
                    {realm.label}
                  </button>
                ))}
              </div>

              {/* Threshold Selector */}
              <div className="flex justify-center gap-2 font-sans text-xs pt-1">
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
            </div>

            {/* Prompt Focus Area */}
            <div className="text-center space-y-3">
              <span className="block font-sans text-xs italic text-[#737373]">
                “{currentVignette.couplet}”
              </span>
              <p className="font-poppins text-xl md:text-2xl font-medium text-[#545454] leading-snug max-w-md mx-auto">
                {currentVignette.question}
              </p>
            </div>

            {/* Input & Action */}
            <form onSubmit={handleSubmit} className="space-y-6">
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

      {/* 3. Micro Footer */}
      <footer className="max-w-lg mx-auto w-full text-center font-sans">
        <p className="text-xs text-[#737373] tracking-wide">
          Dahan dahan. At your own pace and time.
        </p>
      </footer>
    </main>
  );
}
