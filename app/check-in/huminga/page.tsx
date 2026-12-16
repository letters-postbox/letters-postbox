"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";

type Threshold = "huminga" | "dumaloy" | "tumindig";

// Official Canva Embed URLs (nagsisimula sa [suspicious link removed])
const CANVA_EMBED_URLS: Record<Threshold, string> = {
  huminga: "https://www.canva.com/design/DAHP2UJ4ViU/GOOKyvwErAPb-u8zm-f-EQ/view?embed",
  dumaloy: "https://letterspostbox.my.canva.site/dumaloy-30-mins", // I-update kapag nakuha na ang embed link ng Dumaloy
  tumindig: "https://letterspostbox.my.canva.site/tumindig-30-mins", // I-update kapag nakuha na ang embed link ng Tumindig
};

export default function CheckInPage() {
  const params = useParams();
  const router = useRouter();

  const thresholdParam = (params?.threshold as string)?.toLowerCase() as Threshold;
  const activeThreshold: Threshold = CANVA_EMBED_URLS[thresholdParam] ? thresholdParam : "huminga";
  const canvaUrl = CANVA_EMBED_URLS[activeThreshold];

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between selection:bg-[#b0382b]/20 selection:text-[#b0382b]">
      {/* Subtle Brand Header */}
      <header className="w-full bg-[#faf9f6] border-b border-[#e8e6e1]/60 py-3 px-6 flex justify-between items-center z-10 max-w-md mx-auto">
        <a
          href="https://writeletterspostbox.substack.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[11px] tracking-widest text-[#b0382b] hover:opacity-80 transition-opacity uppercase font-medium"
        >
          letters.postbox
        </a>
        <span className="font-serif text-xs text-[#737373] capitalize">
          {activeThreshold} Sanctuary
        </span>
      </header>

      {/* 100% Native Canva Touch-Swipe Frame */}
      <div className="flex-1 w-full max-w-md mx-auto my-auto relative min-h-[580px] h-[calc(100vh-110px)] p-2">
        <iframe
          loading="lazy"
          src={canvaUrl}
          title={`${activeThreshold} Check-in Deck`}
          className="w-full h-full rounded-2xl border border-[#e8e6e1] shadow-sm bg-white"
          allowFullScreen
          allow="fullscreen"
        />
      </div>

      {/* Clean Bottom Navigation Bar */}
      <footer className="w-full bg-[#faf9f6] border-t border-[#e8e6e1]/60 py-3 px-6 flex justify-between items-center z-10 max-w-md mx-auto">
        <a
          href="/"
          className="text-xs font-sans text-[#a39c93] hover:text-[#b0382b] transition-colors font-medium tracking-wide inline-flex items-center gap-1.5"
        >
          <span>←</span>
          <span>Home</span>
        </a>

        <button
          type="button"
          onClick={() => router.push(`/write?threshold=${activeThreshold}`)}
          className="px-5 py-2 rounded-full bg-[#b0382b] text-white hover:bg-[#962e23] font-sans text-xs tracking-wide font-medium transition-all duration-300 shadow-sm cursor-pointer"
        >
          Write to Postbox →
        </button>
      </footer>
    </main>
  );
}
