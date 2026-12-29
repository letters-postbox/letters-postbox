"use client";

import React, { useState, useEffect } from "react";

type Realm = "corporate" | "family" | "relationships";
type Threshold = "huminga" | "dumaloy" | "tumindig";
type FeedFilter = "all" | Realm;

interface PostboxEntry {
  id: string;
  realm: Realm;
  threshold: Threshold;
  text: string;
  created_at?: string;
}

// 🎯 The 9 Specific Question Prompts
const PROMPT_MATRIX: Record<Realm, Record<Threshold, string>> = {
  corporate: {
    huminga: "What work task or problem did you realize wasn't your job to fix today?",
    dumaloy: "What did you finish at work today without overthinking it?",
    tumindig: "Where did you say 'no' at work today to protect your time?",
  },
  family: {
    huminga: "What household problem or family issue did you choose not to carry today?",
    dumaloy: "What did you do at home today without worrying if it was done perfectly?",
    tumindig: "How did you protect your personal time at home today?",
  },
  relationships: {
    huminga: "Whose mood or expectations did you stop worrying about today?",
    dumaloy: "When were you able to just be yourself with someone today?",
    tumindig: "Where did you set a clear limit with someone today?",
  },
};

// ✍️ The 9 Specific "On..." Placeholders
const PLACEHOLDER_MATRIX: Record<Realm, Record<Threshold, string>> = {
  corporate: {
    huminga: "On choosing not to fix it for them...",
    dumaloy: "On choosing good enough over perfect...",
    tumindig: "On choosing not to be available 24/7...",
  },
  family: {
    huminga: "On letting go of other people's stress...",
    dumaloy: "On taking action without overthinking...",
    tumindig: "On resting without feeling guilty...",
  },
  relationships: {
    huminga: "On letting them handle their own reaction...",
    dumaloy: "On stopping the need to prove yourself...",
    tumindig: "On putting your own needs first...",
  },
};

// 🏷️ Subtitles for Posted Micro Cards
const THRESHOLD_SUBTITLES: Record<Threshold, string> = {
  huminga: "Lessening a burden",
  dumaloy: "Taking an imperfect step",
  tumindig: "Holding a boundary",
};

const REALM_LABELS: Record<Realm, string> = {
  corporate: "Work",
  family: "Home",
  relationships: "Relationships",
};

const THRESHOLD_LABELS: { id: Threshold; label: string }[] = [
  { id: "huminga", label: "Huminga" },
  { id: "dumaloy", label: "Dumaloy" },
  { id: "tumindig", label: "Tumindig" },
];

// 📊 Refined Action-Oriented Meta Verbs
const VERB_MAP: Record<Threshold, string> = {
  huminga: "choosing to lessen our burden",
  dumaloy: "choosing an imperfect step",
  tumindig: "choosing to hold a boundary",
};

const REALM_PHRASE_MAP: Record<Realm, string> = {
  corporate: "at work",
  family: "at home",
  relationships: "in our relationships",
};

export default function PostboxPage() {
  const [activeRealm, setActiveRealm] = useState<Realm | null>(null);
  const [activeThreshold, setActiveThreshold] = useState<Threshold>("huminga");
  const [note, setNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isViewingFeed, setIsViewingFeed] = useState(false);
  const [feedFilter, setFeedFilter] = useState<FeedFilter>("all");
  const [currentSwipeIndex, setCurrentSwipeIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const [entries, setEntries] = useState<PostboxEntry[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const MAX_CHARS = 140;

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
              cache: "no-store", // Prevents Vercel/Next.js from serving cached responses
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
          cache: "no-store",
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
    setFeedFilter("all");
    setCurrentSwipeIndex(0);
  };

  const handleHideEntry = async (id: string) => {
    const updated = entries.filter((item) => item.id !== id);
    setEntries(updated);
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
          cache: "no-store",
        });
      } catch (err) {
        console.error("Delete failed on cloud:", err);
      }
    }
  };

  const filteredEntries =
    feedFilter === "all"
      ? entries
      : entries.filter((item) => item.realm === feedFilter);

  const currentQuestion = activeRealm
    ? PROMPT_MATRIX[activeRealm][activeThreshold]
    : "";

  const currentPlaceholder = activeRealm
    ? PLACEHOLDER_MATRIX[activeRealm][activeThreshold]
    : "Write here...";

  // Dynamic Macro Calculation
  const totalEntriesCount = entries.length;
  const humingaCount = entries.filter((e) => e.threshold === "huminga").length;
  const dumaloyCount = entries.filter((e) => e.threshold === "dumaloy").length;
  const tumindigCount = entries.filter((e) => e.threshold === "tumindig").length;

  const humingaPct = totalEntriesCount > 0 ? Math.round((humingaCount / totalEntriesCount) * 100) : 0;
  const dumaloyPct = totalEntriesCount > 0 ? Math.round((dumaloyCount / totalEntriesCount) * 100) : 0;
  const tumindigPct = totalEntriesCount > 0 ? Math.round((tumindigCount / totalEntriesCount) * 100) : 0;

  // Determine dominant threshold
  let topThreshold: Threshold = "huminga";
  let topPct = humingaPct;
  if (dumaloyPct > topPct) {
    topThreshold = "dumaloy";
    topPct = dumaloyPct;
  }
  if (tumindigPct > topPct) {
    topThreshold = "tumindig";
    topPct = tumindigPct;
  }

  // Determine dominant realm for top threshold
  const realmCounts: Record<Realm, number> = { corporate: 0, family: 0, relationships: 0 };
  const targetSubmissions = entries.filter((e) => e.threshold === topThreshold);
  (targetSubmissions.length > 0 ? targetSubmissions : entries).forEach((e) => {
    realmCounts[e.realm] = (realmCounts[e.realm] || 0) + 1;
  });

  let topRealm: Realm = "corporate";
  if (realmCounts.family > realmCounts[topRealm]) topRealm = "family";
  if (realmCounts.relationships > realmCounts[topRealm]) topRealm = "relationships";

  const macroStatement = totalEntriesCount > 0
    ? `In recent days, ${topPct}% of us are ${VERB_MAP[topThreshold]} ${REALM_PHRASE_MAP[topRealm]}.`
    : "In recent days, we are taking space to sense where we stand.";

  const safeIndex = Math.min(
    currentSwipeIndex,
    Math.max(0, filteredEntries.length - 1)
  );

  const currentEntry = filteredEntries[safeIndex];

  const minSwipeDistance = 40;

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEndX(null);
    if (e.touches && e.touches[0]) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches && e.touches[0]) {
      setTouchEndX(e.touches[0].clientX);
    }
  };

  const onTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && safeIndex < filteredEntries.length - 1) {
      setCurrentSwipeIndex(safeIndex + 1);
    }

    if (isRightSwipe && safeIndex > 0) {
      setCurrentSwipeIndex(safeIndex - 1);
    }
  };

  const handleSwipeLeft = () => {
    if (safeIndex < filteredEntries.length - 1) {
      setCurrentSwipeIndex(safeIndex + 1);
    }
  };

  const handleSwipeRight = () => {
    if (safeIndex > 0) {
      setCurrentSwipeIndex(safeIndex - 1);
    }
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
              {"You chose differently today."}
            </h1>
            <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
              {"Kapag handa ka na, balik ka lang ulit."}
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
                  setCurrentSwipeIndex(0);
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
                      setCurrentSwipeIndex(0);
                    }}
                    className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] transition-colors duration-300 font-medium tracking-wide cursor-pointer touch-manipulation select-none"
                  >
                    {"View our small shifts →"}
                  </button>
                </div>
                <div className="border-t border-[#e8e6e1]/60 w-full" />
              </div>
            ) : (
              <div key="writing-space" className="animate-soft-fade space-y-6">
                <div className="flex justify-center gap-7 font-sans text-xs tracking-wider uppercase w-full border-b border-[#e8e6e1]/50 pb-4">
                  {THRESHOLD_LABELS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveThreshold(tab.id)}
                      className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none relative pb-1 ${
                        activeThreshold === tab.id
                          ? "text-[#545454] font-semibold border-b-2 border-[#b0382b]"
                          : "text-[#a39c93] hover:text-[#545454]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="text-center space-y-2 pt-1">
                  <p className="font-serif text-lg md:text-xl text-[#545454] leading-snug pt-2 max-w-sm mx-auto">
                    {currentQuestion}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 pt-1 flex flex-col items-center">
                  <div className="space-y-1.5 w-full">
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={currentPlaceholder}
                      rows={2}
                      maxLength={MAX_CHARS}
                      className="w-full bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-4 md:p-5 text-sm md:text-base text-[#545454] placeholder-[#c5c0b8] placeholder:italic placeholder:font-normal placeholder:text-xs md:placeholder:text-sm focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-sm"
                    />
                    <div className="text-right text-[11px] font-sans text-[#a39c93] tracking-wide pr-1">
                      {MAX_CHARS - note.length} {"characters left"}
                    </div>
                  </div>

                  <p className="font-sans text-[11px] text-[#a39c93] italic tracking-wide text-center pt-2 pb-1">
                    {"Dahan-dahan, at your own pace and time."}
                  </p>

                  <div className="flex flex-col items-center gap-5 w-full pt-2">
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
                      className="font-sans text-xs text-[#a39c93] hover:text-[#b0382b] active:text-[#b0382b] transition-colors duration-300 cursor-pointer inline-flex items-center gap-1.5 tracking-wide touch-manipulation select-none pt-3 mt-1"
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
          <div className="animate-soft-fade space-y-6 py-2">
            {/* MACRO COLLECTIVE MIRROR CARD */}
            <div className="bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-5 md:p-6 space-y-3 text-center shadow-sm">
              <span className="font-sans text-[10px] tracking-widest uppercase text-[#b0382b] font-medium">
                {"SENSING WHERE WE ARE"}
              </span>
              <p className="font-serif text-base md:text-lg text-[#545454] leading-snug">
                {macroStatement}
              </p>

              {/* Soft Proportional Pulse Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex h-2 w-full rounded-full overflow-hidden bg-[#e8e6e1]/50">
                  <div
                    style={{ width: `${humingaPct}%` }}
                    className="bg-[#b0382b]/70 transition-all duration-500"
                    title={`Huminga: ${humingaPct}%`}
                  />
                  <div
                    style={{ width: `${dumaloyPct}%` }}
                    className="bg-[#737373]/50 transition-all duration-500"
                    title={`Dumaloy: ${dumaloyPct}%`}
                  />
                  <div
                    style={{ width: `${tumindigPct}%` }}
                    className="bg-[#a39c93]/40 transition-all duration-500"
                    title={`Tumindig: ${tumindigPct}%`}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-sans text-[#a39c93] px-0.5">
                  <span>{`Huminga (${humingaPct}%)`}</span>
                  <span>{`Dumaloy (${dumaloyPct}%)`}</span>
                  <span>{`Tumindig (${tumindigPct}%)`}</span>
                </div>
              </div>
            </div>

            {/* REALM FILTERS FOR MICRO CARDS */}
            <div className="flex justify-center gap-5 md:gap-6 font-sans text-xs tracking-wider uppercase border-b border-[#e8e6e1]/50 pb-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setFeedFilter("all");
                  setCurrentSwipeIndex(0);
                }}
                className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none pb-1 ${
                  feedFilter === "all"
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
                  onClick={() => {
                    setFeedFilter(realm);
                    setCurrentSwipeIndex(0);
                  }}
                  className={`transition-colors duration-300 cursor-pointer touch-manipulation select-none pb-1 ${
                    feedFilter === realm
                      ? "text-[#545454] font-semibold border-b-2 border-[#b0382b]"
                      : "text-[#a39c93] hover:text-[#545454]"
                  }`}
                >
                  {REALM_LABELS[realm]}
                </button>
              ))}
            </div>

            {/* MICRO CARDS VIEW */}
            <div className="space-y-4">
              {filteredEntries.length === 0 ? (
                <div className="bg-[#ffffff]/60 border border-dashed border-[#e8e6e1] rounded-2xl p-6 text-center">
                  <p className="font-sans text-xs text-[#a39c93] italic">
                    {"Tahimik pa ang espasyo. Ang iyong linya ang unang naitala."}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    className="touch-pan-y select-none"
                  >
                    {currentEntry && (
                      <div
                        key={currentEntry.id}
                        className="bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-6 md:p-7 space-y-4 text-left shadow-sm transition-all relative animate-soft-fade min-h-[180px] flex flex-col justify-between"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] font-sans tracking-widest uppercase text-[#a39c93]">
                            <div className="flex items-center gap-2">
                              <span>{REALM_LABELS[currentEntry.realm]}</span>
                              <span>{"•"}</span>
                              <span className="capitalize">{currentEntry.threshold}</span>
                            </div>
                            {isAdmin && (
                              <button
                                type="button"
                                onClick={() => handleHideEntry(currentEntry.id)}
                                className="text-[#a39c93] hover:text-[#b0382b] transition-colors text-[10px] lowercase cursor-pointer touch-manipulation opacity-50 hover:opacity-100"
                                title="Hide entry"
                              >
                                {"[hide]"}
                              </button>
                            )}
                          </div>
                          <p className="font-sans text-xs text-[#a39c93] tracking-wide italic">
                            {THRESHOLD_SUBTITLES[currentEntry.threshold]}
                          </p>
                        </div>
                        <p className="font-sans text-sm md:text-base text-[#545454] leading-relaxed py-1">
                          {"“"}{currentEntry.text}{"”"}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 px-2 text-[#a39c93]">
                    <button
                      type="button"
                      disabled={safeIndex === 0}
                      onClick={handleSwipeRight}
                      className={`font-sans text-xs transition-colors duration-300 font-medium cursor-pointer touch-manipulation flex items-center gap-1 ${
                        safeIndex === 0
                          ? "opacity-30 cursor-not-allowed"
                          : "hover:text-[#b0382b]"
                      }`}
                    >
                      <span>{"←"}</span>
                      <span>{"Previous"}</span>
                    </button>
                    <span className="font-sans text-[11px] tracking-wider">
                      {safeIndex + 1} {"of"} {filteredEntries.length}
                    </span>
                    <button
                      type="button"
                      disabled={safeIndex >= filteredEntries.length - 1}
                      onClick={handleSwipeLeft}
                      className={`font-sans text-xs transition-colors duration-300 font-medium cursor-pointer touch-manipulation flex items-center gap-1 ${
                        safeIndex >= filteredEntries.length - 1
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
          </div>
        )}
      </div>

      {/* 3. Micro-Footer Area */}
      <footer className="text-center pt-16 pb-8 max-w-md mx-auto w-full space-y-16">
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
        <div className="pt-4">
          <p className="font-sans text-[10px] tracking-widest text-[#a39c93] uppercase font-medium">
            {"© 2026 Light Up"}
          </p>
        </div>
      </footer>
    </main>
  );
}
