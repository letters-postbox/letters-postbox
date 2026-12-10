"use client";

import React, { useState, useEffect } from "react";

type Realm = "corporate" | "family" | "relationships";
type Threshold = "huminga" | "dumaloy" | "tumindig";

interface VignetteData {
  vignetteTitle: string;
  couplet: string;
  question: string;
}

interface PostboxEntry {
  id: string;
  realm: Realm;
  threshold: Threshold;
  text: string;
}

// Zero dummy entries: purong malinis at walang natitirang halimbawa!
const INITIAL_COLLECTIVE_ENTRIES: PostboxEntry[] = [];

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
  const [visibleCount, setVisibleCount] = useState(3);
  const [entries, setEntries] = useState<PostboxEntry[]>(INITIAL_COLLECTIVE_ENTRIES);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("admin") === "true") {
        setIsAdmin(true);
      }
    }
  }, []);

  const currentVignette = activeRealm
    ? VIGNETTE_MATRIX[activeRealm][activeThreshold]
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() || !activeRealm) return;

    const newEntry: PostboxEntry = {
      id: Date.now().toString(),
      realm: activeRealm,
      threshold: activeThreshold,
      text: note.trim(),
    };

    setEntries([newEntry, ...entries]);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setNote("");
    setIsSubmitted(false);
    setActiveRealm(null);
    setActiveThreshold("huminga");
    setVisibleCount(3);
  };

  const handleHideEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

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

      {/* 1. Header Block */}
      <header className="max-w-md mx-auto w-full text-center space-y-3 pt-2">
        {isSubmitted ? (
          <div key="submitted-header" className="animate-soft-fade space-y-2">
            <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
              Received.
            </h1>
            <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              Close the tab and gently return to your day.
            </p>
          </div>
        ) : !activeRealm ? (
          <div key="home-header" className="animate-soft-fade space-y-2">
            <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
              Hingang malalim.
            </h1>
            <p className="font-sans text-base md:text-lg text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              Pwede kang matulala, manahimik, at mag-iwan ng linya.
            </p>
          </div>
        ) : (
          <div key="realm-header" className="animate-soft-fade">
            <h1 className="font-sans text-3xl md:text-4xl font-medium text-[#545454]">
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
              /* Step 1: Categories */
              <div
                key="home-categories"
                className="animate-soft-fade flex flex-col items-center gap-5 md:gap-6 font-serif text-xl md:text-2xl py-8 w-full max-w-xs mx-auto text-center"
              >
                {(Object.keys(REALM_LABELS) as Realm[]).map((realm) => (
                  <button
                    key={realm}
                    type="button"
                    onClick={() => setActiveRealm(realm)}
                    className="text-[#737373] hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-200 cursor-pointer font-normal tracking-wide touch-manipulation select-none"
                  >
                    {REALM_LABELS[realm]}
                  </button>
                ))}
              </div>
            ) : (
              /* Step 2: Form View */
              <div key={activeRealm} className="animate-soft-fade space-y-6">
                <div className="flex justify-center gap-2 font-sans text-xs">
                  {THRESHOLD_LABELS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveThreshold(tab.id)}
                      className={`px-4 py-1.5 rounded-full transition-all duration-300 cursor-pointer touch-manipulation select-none ${
                        activeThreshold === tab.id
                          ? "bg-[#b0382b] text-white font-medium"
                          : "bg-[#f2f0ea] text-[#737373] hover:bg-[#e8e5de]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {currentVignette && (
                  <div
                    key={`${activeRealm}-${activeThreshold}`}
                    className="animate-soft-fade text-center space-y-4 pt-2 pb-1"
                  >
                    <p className="font-sans text-sm md:text-base italic text-[#737373] leading-relaxed max-w-sm mx-auto">
                      &ldquo;{currentVignette.couplet}&rdquo;
                    </p>
                    <p className="font-sans text-xl md:text-2xl font-medium text-[#545454] leading-snug pt-1">
                      {currentVignette.question}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 pt-1">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Write here..."
                    rows={5}
                    className="w-full bg-white border border-[#e8e6e1] rounded-xl p-4 text-sm md:text-base text-[#545454] placeholder-[#a39c93] placeholder:italic focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-sm"
                  />

                  <div className="flex justify-between items-center w-full pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveRealm(null)}
                      className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-300 cursor-pointer inline-flex items-center gap-1 tracking-wide touch-manipulation select-none"
                    >
                      <span>&larr;</span>
                      <span>Back to home</span>
                    </button>

                    <button
                      type="submit"
                      disabled={!note.trim()}
                      className={`px-6 py-2.5 rounded-full font-sans text-[11px] tracking-wider uppercase font-semibold transition-all duration-300 touch-manipulation select-none ${
                        note.trim()
                          ? "bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-sm"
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
          /* Confirmation Screen + Nuanced Collective Feed */
          <div className="animate-soft-fade space-y-8 py-2">
            {/* Other Small Shifts Section */}
            <div className="space-y-5">
              <div className="text-center space-y-1 pb-1">
                <p className="font-serif text-base text-[#545454] font-medium tracking-wide">
                  Other Small Shifts
                </p>
                <p className="font-sans text-[11px] text-[#a39c93] italic tracking-wide">
                  Mga tahimik na galaw ng kapwa
                </p>
              </div>

              {entries.length === 0 ? (
                <div className="bg-white/60 border border-dashed border-[#e8e6e1] rounded-xl p-6 text-center">
                  <p className="font-sans text-xs text-[#a39c93] italic">
                    Tahimik pa ang espasyo. Ang iyong linya ang unang naitala.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {entries.slice(0, visibleCount).map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#e8e6e1] rounded-xl p-4.5 space-y-2 text-left shadow-sm transition-all relative"
                    >
                      <div className="flex items-center justify-between text-[10px] font-sans tracking-widest uppercase text-[#a39c93]">
                        <div className="flex items-center gap-1.5">
                          <span>{REALM_LABELS[item.realm]}</span>
                          <span>•</span>
                          <span className="capitalize">{item.threshold}</span>
                        </div>
                        
                        {/* Secret Admin Mode Hide Button */}
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => handleHideEntry(item.id)}
                            className="text-[#a39c93] hover:text-[#b0382b] transition-colors text-[10px] lowercase cursor-pointer touch-manipulation opacity-50 hover:opacity-100"
                            title="Hide entry"
                          >
                            [hide]
                          </button>
                        )}
                      </div>

                      <p className="font-sans text-sm text-[#545454] leading-relaxed">
                        &ldquo;{item.text}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* View More Option */}
              {visibleCount < entries.length && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 3)}
                    className="text-xs font-sans text-[#a39c93] hover:text-[#b0382b] underline underline-offset-4 transition-colors duration-300 font-medium tracking-wide cursor-pointer touch-manipulation select-none"
                  >
                    View more lines
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 3. Micro-Footer Area */}
      <footer className="text-center pt-6 pb-2 space-y-3">
        {isSubmitted && (
          <div className="animate-soft-fade">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-sans text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 font-medium tracking-wide cursor-pointer touch-manipulation select-none inline-flex items-center gap-1"
            >
              <span>&larr;</span>
              <span>Home</span>
            </button>
          </div>
        )}

        <div>
          <a
            href="https://writeletterspostbox.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] tracking-widest text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 uppercase font-medium inline-block opacity-75 hover:opacity-100 touch-manipulation"
          >
            letters.postbox
          </a>
        </div>
      </footer>
    </main>
  );
}
