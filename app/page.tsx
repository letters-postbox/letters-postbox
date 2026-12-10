"use client";

import React, { useState } from "react";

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

const INITIAL_COLLECTIVE_ENTRIES: PostboxEntry[] = [
  {
    id: "1",
    realm: "corporate",
    threshold: "huminga",
    text: "Sinabi kong 'hindi muna ngayon' sa karagdagang task pagpatak ng 6 PM.",
  },
  {
    id: "2",
    realm: "family",
    threshold: "dumaloy",
    text: "Tumahimik na lang muna sa group chat imbes na sumalo ng gulo.",
  },
  {
    id: "3",
    realm: "relationships",
    threshold: "tumindig",
    text: "Pinili kong 'wag magpaliwanag nang paulit-ulit ngayong gabi.",
  },
  {
    id: "4",
    realm: "corporate",
    threshold: "dumaloy",
    text: "Inamin kong pagod na ako bago pa ako tuluyang maglaho.",
  },
];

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
  const [isViewingCollective, setIsViewingCollective] = useState(false);
  const [entries, setEntries] = useState<PostboxEntry[]>(INITIAL_COLLECTIVE_ENTRIES);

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
    setIsViewingCollective(false);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-10 md:py-16 selection:bg-[#b0382b]/15 selection:text-[#b0382b]">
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
        {!activeRealm && !isViewingCollective ? (
          <div key="home-header" className="animate-soft-fade space-y-2">
            <h1 className="font-lora text-3xl md:text-4xl font-normal text-[#545454]">
              Hingang malalim.
            </h1>
            <p className="font-sans text-base md:text-lg text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              Pwede kang matulala, manahimik, at mag-iwan ng linya.
            </p>
          </div>
        ) : isViewingCollective ? (
          <div key="collective-header" className="animate-soft-fade space-y-2">
            <h1 className="font-lora text-2xl md:text-3xl font-normal text-[#545454]">
              Mga Linya ng Kapwa
            </h1>
            <p className="font-sans text-xs text-[#a39c93]">
              Quiet anonymous reflections from the postbox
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
        {/* VIEW A: HOME & OPEN VIEWING LINK */}
        {!activeRealm && !isViewingCollective && (
          <div key="home-view" className="animate-soft-fade text-center space-y-8">
            <div className="flex flex-col items-center gap-5 md:gap-6 font-lora text-xl md:text-2xl py-4 w-full max-w-xs mx-auto">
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

            {/* Subtle Open Viewing Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsViewingCollective(true)}
                className="font-sans text-xs text-[#a39c93] [@media(hover:hover)]:hover:text-[#b0382b] active:text-[#b0382b] underline underline-offset-4 transition-colors duration-300 font-medium tracking-wide touch-manipulation select-none"
              >
                Sulyap sa mga linya ng kapwa
              </button>
            </div>
          </div>
        )}

        {/* VIEW B: DIRECT OPEN VIEWING (COLLECTIVE FEED) */}
        {isViewingCollective && !isSubmitted && (
          <div key="collective-view" className="animate-soft-fade space-y-6">
            <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
              {entries.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#e8e6e1]/80 rounded-xl p-4 space-y-2 text-left shadow-2xs transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] font-sans tracking-wider uppercase text-[#a39c93]">
                    <span>{REALM_LABELS[item.realm]}</span>
                    <span className="capitalize">{item.threshold}</span>
                  </div>
                  <p className="font-sans text-sm text-[#545454] leading-relaxed">
                    “{item.text}”
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center w-full pt-4 border-t border-[#e8e6e1]">
              <button
                type="button"
                onClick={() => setIsViewingCollective(false)}
                className="font-sans text-xs text-[#a39c93] [@media(hover:hover)]:hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-300 cursor-pointer inline-flex items-center gap-1 tracking-wide touch-manipulation select-none"
              >
                <span>←</span>
                <span>Bumalik</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsViewingCollective(false);
                  setActiveRealm("corporate");
                }}
                className="px-5 py-2 rounded-full font-sans text-[11px] tracking-wider uppercase font-semibold bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-2xs touch-manipulation select-none transition-all duration-300"
              >
                Mag-iwan ng linya
              </button>
            </div>
          </div>
        )}

        {/* VIEW C: FORM ENTRY VIEW */}
        {activeRealm && !isSubmitted && (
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
                      : "bg-[#f2f0ea] text-[#737373] [@media(hover:hover)]:hover:bg-[#e8e5de]"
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
                  “{currentVignette.couplet}”
                </p>
                <p className="font-poppins text-xl md:text-2xl font-medium text-[#545454] leading-snug pt-1">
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
                className="w-full bg-white border border-[#e8e6e1] rounded-xl p-4 text-sm md:text-base text-[#545454] placeholder-[#a39c93] placeholder:italic focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-2xs"
              />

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

        {/* VIEW D: CONFIRMATION SCREEN + COLLECTIVE FEED */}
        {isSubmitted && (
          <div className="animate-soft-fade space-y-10 py-4">
            <div className="text-center space-y-3">
              <h2 className="font-poppins text-2xl font-medium text-[#545454]">
                Received.
              </h2>
              <p className="font-sans text-sm text-[#737373] max-w-xs mx-auto leading-relaxed">
                Dahan-dahan. Naisalin na ang iyong linya.
              </p>
              <div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-sans text-[#737373] [@media(hover:hover)]:hover:text-[#b0382b] underline underline-offset-4 transition-colors duration-300 font-medium tracking-wide uppercase touch-manipulation select-none pt-1"
                >
                  Drop another line
                </button>
              </div>
            </div>

            <div className="border-t border-[#e8e6e1] pt-8 space-y-4">
              <div className="text-center space-y-1">
                <p className="font-lora text-sm text-[#545454] font-medium">
                  Mga Linya ng Kapwa
                </p>
                <p className="font-sans text-[11px] text-[#a39c93]">
                  Quiet anonymous reflections from the postbox
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {entries.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#e8e6e1]/80 rounded-xl p-4 space-y-2 text-left shadow-2xs transition-all"
                  >
                    <div className="flex items-center justify-between text-[10px] font-sans tracking-wider uppercase text-[#a39c93]">
                      <span>{REALM_LABELS[item.realm]}</span>
                      <span className="capitalize">{item.threshold}</span>
                    </div>
                    <p className="font-sans text-sm text-[#545454] leading-relaxed">
                      “{item.text}”
                    </p>
                  </div>
                ))}
              </div>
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
