"use client";

import React, { useState } from "react";

type Realm = "corporate" | "family" | "relationships";
type Threshold = "huminga" | "dumaloy" | "tumindig";

interface VignetteData {
  vignetteTitle: string;
  couplet: string;
  scenario: string;
  question: string;
}

const VIGNETTE_MATRIX: Record<Realm, Record<Threshold, VignetteData>> = {
  corporate: {
    huminga: {
      vignetteTitle: "Resignation_FINAL.docx",
      couplet: "“Kumakapit sa nakasanayan, takot sa sariling kalayaan.”",
      scenario: "Sitting in the dark, staring at an unsent resignation draft.",
      question: "What small weight did you set down today?",
    },
    dumaloy: {
      vignetteTitle: "3 AM Jobstreet Panic",
      couplet: "“'Di mapakali sa gitna ng gabi—pagod sa 'di pa naman nangyayari.”",
      scenario: "Scrolling through open job tabs on your laptop at 3:00 AM.",
      question: "What small, imperfect step did you take today?",
    },
    tumindig: {
      vignetteTitle: "Tocino Patiently Waits",
      couplet: "“Trabaho’y ayaw bitawan, sarili’y pinagkakaitan.”",
      scenario: "A work notification lighting up your phone right as you sit down for dinner.",
      question: "What quiet boundary did you hold today?",
    },
  },
  family: {
    huminga: {
      vignetteTitle: "Clean As You Go",
      couplet: "“Sinasalo bawat gulo, ginhawa’y ’di mabuo.”",
      scenario: "Washing dishes in complete silence while an argument breaks out down the hallway.",
      question: "What small weight did you set down today?",
    },
    dumaloy: {
      vignetteTitle: "Barbara was here '06",
      couplet: "“Pilit kinukuskos ang mantsa, hanap ay sariling halaga.”",
      scenario: "Scrubbing a stubborn stain late at night after a tense family dinner.",
      question: "What small, imperfect step did you take today?",
    },
    tumindig: {
      vignetteTitle: "Check. Check. Check.",
      couplet: "“Inaako ang kaayusan—sarili’y nakakalimutan.”",
      scenario: "Unloading heavy groceries while your personal takeout drink sits melting in the bag.",
      question: "What quiet boundary did you hold today?",
    },
  },
  relationships: {
    huminga: {
      vignetteTitle: "Polka Dots",
      couplet: "“Sarili’y pinagkakasya—ayon sa hugis ng iba.”",
      scenario: "Forcing a smile during an anniversary picnic photoshoot.",
      question: "What small weight did you set down today?",
    },
    dumaloy: {
      vignetteTitle: "Extra Ordinary",
      couplet: "“Nagpapakitang-tao, takot maging totoo.”",
      scenario: "Rewriting a simple message several times after an old coworker reaches out.",
      question: "What small, imperfect step did you take today?",
    },
    tumindig: {
      vignetteTitle: "Stranger On My Shoulder",
      couplet: "“Pinapasan ang bigat—’wag lang gumuho lahat.”",
      scenario: "Commuting home on a UV Express while a sleeping stranger leans on your shoulder.",
      question: "What quiet boundary did you hold today?",
    },
  },
};

const REALM_LABELS: { id: Realm; label: string }[] = [
  { id: "corporate", label: "Corporate & Career" },
  { id: "family", label: "Family & Roles" },
  { id: "relationships", label: "Relationships & Ties" },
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
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-4 py-8 md:py-14 selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
      {/* 1. Header Container - Substack Editorial Style */}
      <header className="max-w-xl mx-auto w-full text-center space-y-2 pt-2">
        <p className="font-sans text-[11px] tracking-widest uppercase font-semibold text-[#737373]">
          Letters.Postbox
        </p>
        <h1 className="font-poppins text-2xl md:text-3xl font-semibold text-[#545454] tracking-tight">
          Hingang malalim.
        </h1>
        <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed">
          Pwede kang matulala, manahimik, at mag-iwan ng linya.
        </p>
        <div className="w-12 h-[1px] bg-[#e8e6e1] mx-auto pt-2" />
      </header>

      {/* 2. Main Sanctuary Container */}
      <div className="max-w-xl mx-auto w-full my-auto py-6 space-y-5">
        {/* Realm / Context Switcher */}
        <div className="space-y-1.5 text-center">
          <span className="block font-sans text-[10px] uppercase tracking-widest text-[#737373] font-semibold">
            Select Your Life Context
          </span>
          <div className="flex flex-wrap justify-center gap-1.5 font-sans text-xs">
            {REALM_LABELS.map((realm) => {
              const isActive = activeRealm === realm.id;
              return (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => setActiveRealm(realm.id)}
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer font-medium border ${
                    isActive
                      ? "bg-[#545454] text-white border-[#545454]"
                      : "bg-transparent text-[#737373] border-[#e2dfd7] hover:bg-[#f2f0ea]"
                  }`}
                >
                  {realm.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card Container */}
        {!isSubmitted ? (
          <div className="bg-white border border-[#e8e6e1] rounded-2xl p-6 md:p-8 shadow-xs transition-all duration-300 space-y-6">
            {/* Threshold Tabs */}
            <nav className="flex justify-center gap-2 font-sans text-xs md:text-sm">
              {THRESHOLD_LABELS.map((tab) => {
                const isActive = activeThreshold === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveThreshold(tab.id)}
                    className={`px-4 py-2 rounded-full transition-all duration-200 cursor-pointer font-medium ${
                      isActive
                        ? "bg-[#b0382b] text-white shadow-xs"
                        : "bg-[#f2f0ea] text-[#737373] hover:bg-[#e8e5de]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Substack Vignette Anchor Block */}
            <div className="text-center space-y-2 pt-1 border-t border-[#f4f2ed]">
              <span className="block font-poppins text-lg md:text-xl font-semibold text-[#545454] pt-3">
                {currentVignette.vignetteTitle}
              </span>
              <p className="font-sans italic text-sm md:text-base text-[#737373] leading-relaxed max-w-md mx-auto">
                {currentVignette.couplet}
              </p>
              <p className="font-sans text-xs text-[#a39c93]">
                {currentVignette.scenario}
              </p>

              <div className="pt-4">
                <p className="font-poppins text-lg md:text-xl font-medium text-[#545454] leading-snug">
                  “{currentVignette.question}”
                </p>
              </div>
            </div>

            {/* Textarea Form */}
            <form onSubmit={handleSubmit} className="space-y-5 pt-2">
              <div className="relative">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type here..."
                  rows={4}
                  className="w-full bg-[#faf9f6] border border-[#e2dfd7] rounded-xl p-4 text-base text-[#545454] placeholder-[#a39c93] focus:outline-none focus:border-[#b0382b] focus:ring-1 focus:ring-[#b0382b] transition-all resize-none font-sans leading-relaxed"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end items-center">
                <button
                  type="submit"
                  disabled={!note.trim()}
                  className={`px-7 py-2.5 rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition-all duration-300 flex items-center gap-2 ${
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
          /* Success Screen */
          <div className="bg-white border border-[#e8e6e1] rounded-2xl p-8 md:p-10 shadow-xs text-center space-y-5 my-2">
            <h2 className="font-poppins text-2xl md:text-3xl font-medium text-[#545454]">
              Received.
            </h2>
            <p className="font-sans text-base text-[#737373] max-w-sm mx-auto leading-relaxed">
              Dahan-dahan. You may close this tab and return to your day.
            </p>
            <div className="pt-2">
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
      <footer className="max-w-xl mx-auto w-full text-center pt-2 font-sans">
        <p className="text-xs text-[#737373] tracking-wide">
          Dahan dahan. At your own pace and time.
        </p>
      </footer>
    </main>
  );
}
