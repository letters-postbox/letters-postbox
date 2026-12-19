"use client";

import React, { useState, useEffect } from "react";

type Realm = "corporate" | "family" | "relationships";
type Threshold = "huminga" | "dumaloy" | "tumindig";
type FeedRealmFilter = "all" | Realm;
type FeedThresholdFilter = "all" | Threshold;

interface PostboxEntry {
  id: string;
  realm: Realm;
  threshold: Threshold;
  text: string;
  created_at?: string;
}

const PROMPT_MATRIX: Record<Realm, Record<Threshold, string>> = {
  corporate: {
    huminga: "What small weight did you set down at work today?",
    dumaloy: "What small, imperfect step did you take at work today?",
    tumindig: "What quiet boundary did you hold at work today?",
  },
  family: {
    huminga: "What small weight did you set down at home today?",
    dumaloy: "What small, imperfect step did you take at home today?",
    tumindig: "What quiet boundary did you hold at home today?",
  },
  relationships: {
    huminga: "What small weight did you set down in your relationships today?",
    dumaloy: "What small, imperfect step did you take in your relationships today?",
    tumindig: "What quiet boundary did you hold in your relationships today?",
  },
};

const REALM_LABELS: Record<Realm, string> = {
  corporate: "Work",
  family: "Home",
  relationships: "Relationships",
};

const THRESHOLD_LABELS: { id: Threshold; title: string; subtitle: string }[] = [
  { id: "huminga", title: "Huminga", subtitle: "Setting down a weight" },
  { id: "dumaloy", title: "Dumaloy", subtitle: "Taking an imperfect step" },
  { id: "tumindig", title: "Tumindig", subtitle: "Holding a quiet boundary" },
];

const THRESHOLD_INTENTS: Record<Threshold, string> = {
  huminga: "Setting down a weight",
  dumaloy: "Taking an imperfect step",
  tumindig: "Holding a quiet boundary",
};

export default function PostboxPage() {
  const [activeRealm, setActiveRealm] = useState<Realm | null>(null);
  const [activeThreshold, setActiveThreshold] = useState<Threshold>("huminga");
  const [note, setNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isViewingFeed, setIsViewingFeed] = useState(false);
  const [feedRealmFilter, setFeedRealmFilter] = useState<FeedRealmFilter>("all");
  const [feedThresholdFilter, setFeedThresholdFilter] = useState<FeedThresholdFilter>("all");
  const [cardIndex, setCardIndex] = useState(0);
  const [entries, setEntries] = useState<PostboxEntry[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // Touch swipe state
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const MAX_CHARS = 300;
  const MIN_SWIPE_DISTANCE = 50;

  useEffect(() => {
    let isMounted = true;
    async function loadEntries() {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (url && key) {
        const cleanUrl = url.replace(/\/$/, "");
        try {
          const res = await fetch(
            `${cleanUrl}/rest/v1/postbox_entries?select=*&order=created_at.desc`,
            {
              headers: {
                apikey: key,
                Authorization: `Bearer ${key}`,
              },
            }
          );
          if (res.ok) {
            const data = await res.json();
            if (isMounted && Array.isArray(data)) {
              setEntries(data as PostboxEntry[]);
              return;
            }
          }
        } catch (e) {
          console.error("Supabase fetch error, using local fallback:", e);
        }
      }

      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("postbox_entries");
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            if (isMounted && Array.isArray(parsed)) {
              setEntries(parsed);
            }
          } catch (e) {
            console.error("localStorage parse error:", e);
          }
        }
      }
    }

    loadEntries();

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("admin") === "true") {
        setIsAdmin(true);
      }
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSelectRealm = (realm: Realm) => {
    setActiveRealm(realm);
    setActiveThreshold("huminga");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() || !activeRealm) return;

    const newEntry: PostboxEntry = {
      id: Date.now().toString(),
      realm: activeRealm,
      threshold: activeThreshold,
      text: note.trim(),
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    setIsSubmitted(true);
    setIsViewingFeed(false);
    setCardIndex(0);

    if (typeof window !== "undefined") {
      localStorage.setItem("postbox_entries", JSON.stringify(updated));
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) {
      const cleanUrl = url.replace(/\/$/, "");
      try {
        await fetch(`${cleanUrl}/rest/v1/postbox_entries`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: key,
            Authorization: `Bearer ${key}`,
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            realm: activeRealm,
            threshold: activeThreshold,
            text: note.trim(),
          }),
        });
      } catch (err) {
        console.error("Cloud sync failed:", err);
      }
    }
  };

  const handleReset = () => {
    setNote("");
    setIsSubmitted(false);
    setIsViewingFeed(false);
    setActiveRealm(null);
    setActiveThreshold("huminga");
    setFeedRealmFilter("all");
    setFeedThresholdFilter("all");
    setCardIndex(0);
  };

  const handleHideEntry = async (id: string) => {
    const updated = entries.filter((item) => item.id !== id);
    setEntries(updated);
    if (cardIndex >= updated.length && cardIndex > 0) {
      setCardIndex(updated.length - 1);
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("postbox_entries", JSON.stringify(updated));
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) {
      const cleanUrl = url.replace(/\/$/, "");
      try {
        await fetch(`${cleanUrl}/rest/v1/postbox_entries?id=eq.${id}`, {
          method: "DELETE",
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
          },
        });
      } catch (err) {
        console.error("Delete failed on cloud:", err);
      }
    }
  };

  const filteredEntries = entries.filter((item) => {
    const matchesRealm = feedRealmFilter === "all" || item.realm === feedRealmFilter;
    const matchesThreshold = feedThresholdFilter === "all" || item.threshold === feedThresholdFilter;
    return matchesRealm && matchesThreshold;
  });

  const currentQuestion = activeRealm
    ? PROMPT_MATRIX[activeRealm][activeThreshold]
    : "";

  // Touch Swipe Handlers
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > MIN_SWIPE_DISTANCE;
    const isRightSwipe = distance < -MIN_SWIPE_DISTANCE;

    if (isLeftSwipe && cardIndex < filteredEntries.length - 1) {
      setCardIndex((prev) => prev + 1);
    }
    if (isRightSwipe && cardIndex > 0) {
      setCardIndex((prev) => prev - 1);
    }
  };

  const handleRealmFilterChange = (realm: FeedRealmFilter) => {
    setFeedRealmFilter(realm);
    setFeedThresholdFilter("all"); // reset sub-filter for progressive disclosure
    setCardIndex(0);
  };

  const handleThresholdFilterChange = (threshold: FeedThresholdFilter) => {
    setFeedThresholdFilter(threshold);
    setCardIndex(0);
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

      {/* 1. Permanent Brand Header */}
      <header className="max-w-md mx-auto w-full text-center space-y-4 pt-2">
        <div className="pb-1">
          <a
            href="https://writeletterspostbox.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] tracking-widest text-[#b0382b] hover:opacity-80 transition-opacity duration-300 uppercase font-medium inline-block touch-manipulation"
          >
            {"letters.postbox"}
          </a>
        </div>

        {isSubmitted && !isViewingFeed ? (
          <div key="submitted-header" className="animate-soft-fade space-y-2 pt-3">
            <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
              {"Received."}
            </h1>
            <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              {"Close the tab and return to your day."}
            </p>
          </div>
        ) : isViewingFeed ? (
          <div key="viewing-header" className="animate-soft-fade space-y-2 pt-3">
            <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
              {"Our small shifts"}
            </h1>
          </div>
        ) : !activeRealm ? (
          <div key="home-header" className="animate-soft-fade space-y-2 pt-3">
            <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
              {"Hingang malalim."}
            </h1>
            <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              {"Pwede kang matulala, manahimik, at mag-iwan ng linya."}
            </p>
          </div>
        ) : (
          <div key="realm-header" className="animate-soft-fade space-y-1 pt-3 pb-2">
            <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
              {REALM_LABELS[activeRealm]}
            </h1>
          </div>
        )}
      </header>

      {/* 2. Main Interaction Area */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        {isSubmitted && !isViewingFeed ? (
          /* Progressive Confirmation Screen */
          <div
            key="submitted-action"
            className="animate-soft-fade flex flex-col items-center gap-6 py-6 w-full max-w-xs mx-auto text-center"
          >
            <div className="border-t border-[#e8e6e1]/60 w-full" />
            <div className="py-2">
              <button
                type="button"
                onClick={() => {
                  setIsViewingFeed(true);
                  setCardIndex(0);
                }}
                className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 font-medium tracking-wide cursor-pointer touch-manipulation select-none inline-flex items-center gap-2"
              >
                <span>{"View our small shifts"}</span>
                <span>{"→"}</span>
              </button>
            </div>
            <div className="border-t border-[#e8e6e1]/60 w-full" />
          </div>
        ) : !isSubmitted && !isViewingFeed ? (
          <div>
            {!activeRealm ? (
              /* Step 1: Category Selection + Direct Feed Link */
              <div
                key="home-categories"
                className="animate-soft-fade flex flex-col items-center gap-6 py-4 w-full max-w-xs mx-auto text-center"
              >
                <div className="border-t border-[#e8e6e1]/60 w-full" />
                <div className="flex flex-col gap-5 md:gap-6 font-sans text-lg md:text-xl py-1">
                  {(Object.keys(REALM_LABELS) as Realm[]).map((realm) => (
                    <button
                      key={realm}
                      type="button"
                      onClick={() => handleSelectRealm(realm)}
                      className="text-[#737373] hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-200 cursor-pointer font-medium tracking-wide touch-manipulation select-none"
                    >
                      {REALM_LABELS[realm]}
                    </button>
                  ))}
                </div>
                <div className="pt-6 border-t border-[#e8e6e1]/60 w-full">
                  <button
                    type="button"
                    onClick={() => {
                      setIsViewingFeed(true);
                      setCardIndex(0);
                    }}
                    className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 font-medium tracking-wide cursor-pointer touch-manipulation select-none"
                  >
                    {"View our small shifts →"}
                  </button>
                </div>
                <div className="border-t border-[#e8e6e1]/60 w-full" />
              </div>
            ) : (
              /* Step 2: Direct Writing Space with Threshold Tabs */
              <div key="writing-space" className="animate-soft-fade space-y-6">
                {/* Threshold Tabs (Huminga / Dumaloy / Tumindig) */}
                <div className="flex justify-center gap-7 font-sans text-xs tracking-wider uppercase w-full border-b border-[#e8e6e1]/50 pb-4">
                  {THRESHOLD_LABELS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveThreshold(tab.id as Threshold)}
                      className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none relative pb-1 ${
                        activeThreshold === tab.id
                          ? "text-[#545454] font-semibold border-b-2 border-[#b0382b]"
                          : "text-[#a39c93] hover:text-[#545454]"
                      }`}
                    >
                      {tab.title}
                    </button>
                  ))}
                </div>

                {/* Specific Question Prompt */}
                <div className="text-center space-y-2 pt-1">
                  <p className="font-serif text-lg md:text-xl text-[#545454] leading-snug pt-2 max-w-sm mx-auto">
                    {currentQuestion}
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6 pt-1 flex flex-col items-center">
                  <div className="space-y-1.5 w-full">
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Write here..."
                      rows={5}
                      maxLength={MAX_CHARS}
                      className="w-full bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-4 md:p-5 text-sm md:text-base text-[#545454] placeholder-[#a39c93] placeholder:italic focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-sm"
                    />
                    <div className="text-right text-[11px] font-sans text-[#a39c93] tracking-wide pr-1">
                      {MAX_CHARS - note.length} {"characters left"}
                    </div>
                  </div>

                  {/* Somatic Grounding Micro-Footer */}
                  <p className="font-sans text-[11px] text-[#a39c93] italic tracking-wide text-center pt-2 pb-1">
                    {"Dahan-dahan, at your own pace and time."}
                  </p>

                  <div className="flex flex-col items-center gap-4 w-full">
                    <button
                      type="submit"
                      disabled={!note.trim()}
                      className={`px-8 py-3 rounded-full font-sans text-xs tracking-wide font-medium transition-all duration-300 touch-manipulation select-none ${
                        note.trim()
                          ? "bg-[#b0382b] text-white hover:bg-[#962e23] cursor-pointer shadow-sm"
                          : "bg-[#e8e5de] text-[#a8a197] cursor-not-allowed"
                      }`}
                    >
                      {"Drop to Postbox"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveRealm(null)}
                      className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-300 cursor-pointer inline-flex items-center gap-1.5 tracking-wide touch-manipulation select-none"
                    >
                      <span>{"←"}</span>
                      <span>{"Change Category"}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        ) : (
          /* PROGRESSIVE DISCLOSURE SWIPE FEED VIEW (CLEAN & UNCLUTTERED) */
          <div className="animate-soft-fade space-y-5 py-2">
            {/* Step 1: Clean Primary Realm Header */}
            <div className="space-y-3 border-b border-[#e8e6e1]/50 pb-3">
              <div className="flex justify-center gap-5 md:gap-6 font-sans text-xs tracking-wider uppercase">
                <button
                  type="button"
                  onClick={() => handleRealmFilterChange("all")}
                  className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none pb-1 ${
                    feedRealmFilter === "all"
                      ? "text-[#545454] font-semibold border-b-2 border-[#b0382b]"
                      : "text-[#a39c93] hover:text-[#545454]"
                  }`}
                >
                  {"All"}
                </button>
                {(Object.keys(REALM_LABELS) as Realm[]).map((realm) => (
                  <button
                    key={realm}
                    type="button"
                    onClick={() => handleRealmFilterChange(realm)}
                    className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none pb-1 ${
                      feedRealmFilter === realm
                        ? "text-[#545454] font-semibold border-b-2 border-[#b0382b]"
                        : "text-[#a39c93] hover:text-[#545454]"
                    }`}
                  >
                    {REALM_LABELS[realm]}
                  </button>
                ))}
              </div>

              {/* Step 2: Progressive Sub-Filter (Gently appears only when a specific Category is chosen) */}
              {feedRealmFilter !== "all" && (
                <div className="flex justify-center gap-3 font-sans text-[11px] tracking-wide animate-soft-fade pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleThresholdFilterChange("all")}
                    className={`transition-colors cursor-pointer touch-manipulation ${
                      feedThresholdFilter === "all"
                        ? "text-[#b0382b] font-medium underline underline-offset-2"
                        : "text-[#a39c93] hover:text-[#545454]"
                    }`}
                  >
                    {`All ${REALM_LABELS[feedRealmFilter]}`}
                  </button>
                  <span className="text-[#e8e6e1]">{"•"}</span>
                  {THRESHOLD_LABELS.map((tab, idx) => (
                    <React.Fragment key={tab.id}>
                      <button
                        type="button"
                        onClick={() => handleThresholdFilterChange(tab.id as FeedThresholdFilter)}
                        className={`transition-colors cursor-pointer touch-manipulation capitalize ${
                          feedThresholdFilter === tab.id
                            ? "text-[#b0382b] font-medium underline underline-offset-2"
                            : "text-[#a39c93] hover:text-[#545454]"
                        }`}
                      >
                        {tab.title}
                      </button>
                      {idx < THRESHOLD_LABELS.length - 1 && (
                        <span className="text-[#e8e6e1]">{"•"}</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>

            {/* Single Card Container with Touch Swipe Gesture */}
            {filteredEntries.length === 0 ? (
              <div className="bg-[#ffffff]/60 border border-dashed border-[#e8e6e1] rounded-2xl p-8 text-center min-h-[220px] flex items-center justify-center">
                <p className="font-sans text-xs text-[#a39c93] italic">
                  {"Tahimik pa ang espasyo sa kategoryang ito."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Active Card */}
                {filteredEntries[cardIndex] && (
                  <div
                    key={filteredEntries[cardIndex].id}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    className="bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-6 md:p-8 space-y-4 text-left shadow-sm transition-all animate-soft-fade min-h-[240px] flex flex-col justify-between touch-pan-y select-none"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-sans tracking-widest uppercase text-[#a39c93]">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-[#545454]">
                            {REALM_LABELS[filteredEntries[cardIndex].realm]}
                          </span>
                          <span>{"•"}</span>
                          <span className="capitalize font-medium text-[#b0382b]">
                            {filteredEntries[cardIndex].threshold}
                          </span>
                        </div>
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() =>
                              handleHideEntry(filteredEntries[cardIndex].id)
                            }
                            className="text-[#a39c93] hover:text-[#b0382b] transition-colors text-[10px] lowercase cursor-pointer touch-manipulation opacity-50 hover:opacity-100 pl-2"
                            title="Hide entry"
                          >
                            {"[hide]"}
                          </button>
                        )}
                      </div>
                      <p className="font-sans text-xs text-[#a39c93] italic pt-0.5">
                        {THRESHOLD_INTENTS[filteredEntries[cardIndex].threshold]}
                      </p>
                    </div>

                    <p className="font-sans text-base md:text-lg text-[#545454] leading-relaxed my-auto py-2">
                      {"“"}{filteredEntries[cardIndex].text}{"”"}
                    </p>

                    <div className="text-right text-[10px] font-sans text-[#a39c93] tracking-widest uppercase pt-2 border-t border-[#e8e6e1]/40">
                      {"Swipe or use arrows"}
                    </div>
                  </div>
                )}

                {/* Subtle Navigation & Card Counter */}
                <div className="flex items-center justify-between px-2 pt-1 font-sans text-xs text-[#a39c93]">
                  <button
                    type="button"
                    onClick={() => setCardIndex((prev) => Math.max(0, prev - 1))}
                    disabled={cardIndex === 0}
                    className={`transition-colors duration-200 cursor-pointer touch-manipulation select-none flex items-center gap-1 ${
                      cardIndex === 0
                        ? "opacity-30 cursor-not-allowed"
                        : "hover:text-[#b0382b]"
                    }`}
                  >
                    <span>{"←"}</span>
                    <span>{"Previous"}</span>
                  </button>

                  <span className="tracking-widest font-mono text-[11px] text-[#737373]">
                    {cardIndex + 1} / {filteredEntries.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setCardIndex((prev) =>
                        Math.min(filteredEntries.length - 1, prev + 1)
                      )
                    }
                    disabled={cardIndex >= filteredEntries.length - 1}
                    className={`transition-colors duration-200 cursor-pointer touch-manipulation select-none flex items-center gap-1 ${
                      cardIndex >= filteredEntries.length - 1
                        ? "opacity-30 cursor-not-allowed"
                        : "hover:text-[#b0382b]"
                    }`}
                  >
                    <span>{"Next"}</span>
                    <span>{"→"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Micro-Footer Area */}
      <footer className="text-center pt-8 pb-4 max-w-md mx-auto w-full">
        {(isSubmitted || isViewingFeed) && (
          <div className="animate-soft-fade">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-sans text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 font-medium tracking-wide cursor-pointer touch-manipulation select-none inline-flex items-center gap-1.5"
            >
              <span>{"←"}</span>
              <span>{"Home"}</span>
            </button>
          </div>
        )}
      </footer>
    </main>
  );
}
