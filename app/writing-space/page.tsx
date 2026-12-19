"use client";

import React, { useState } from "react";

const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";
const SUBSTACK_URL = "https://writeletterspostbox.substack.com/";

export default function WritingSpacePage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleClear = () => {
    setText("");
    setCopied(false);
  };

  const handleLeave = () => {
    if (typeof window !== "undefined") {
      window.location.href = SUBSTACK_URL;
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#545454] flex flex-col justify-between px-6 py-10 md:py-16 selection:bg-[#b0382b]/20 selection:text-[#b0382b] font-sans">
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
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] tracking-widest text-[#b0382b] hover:opacity-80 transition-opacity duration-300 uppercase font-medium inline-block touch-manipulation"
          >
            {"letters.postbox"}
          </a>
        </div>

        <div className="animate-soft-fade space-y-2 pt-3">
          <h1 className="font-serif text-3xl md:text-4xl font-normal text-[#545454]">
            {"Hingang malalim."}
          </h1>
          <p className="font-sans text-sm md:text-base text-[#737373] leading-relaxed max-w-sm mx-auto pt-1">
            {"Pwede kang matulala, manahimik at mapag-isa."}
          </p>
        </div>
      </header>

      {/* 2. Main Writing Space Area */}
      <div className="max-w-md mx-auto w-full my-auto py-6">
        <div className="animate-soft-fade space-y-5">
          <div className="space-y-1.5 w-full">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type here..."
              rows={8}
              className="w-full bg-[#ffffff] border border-[#e8e6e1] rounded-2xl p-5 md:p-6 text-sm md:text-base text-[#545454] placeholder-[#a39c93] placeholder:italic focus:outline-none focus:border-[#b0382b] transition-all resize-none font-sans leading-relaxed shadow-sm"
            />
          </div>

          {/* Somatic Grounding Micro-Text */}
          <p className="font-sans text-[11px] text-[#a39c93] italic tracking-wide text-center pt-1 pb-1">
            {"Dahan-dahan. At your own pace and time."}
          </p>

          {/* Action Options Footer Bar (Copy, Clear, Leave) */}
          <div className="flex items-center justify-center gap-6 pt-2 font-sans text-xs">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!text.trim()}
              className={`transition-colors duration-200 cursor-pointer touch-manipulation font-medium ${
                copied
                  ? "text-[#b0382b]"
                  : text.trim()
                  ? "text-[#545454] hover:text-[#b0382b]"
                  : "text-[#dcd9d0] cursor-not-allowed"
              }`}
            >
              {copied ? "Copied!" : "Copy"}
            </button>

            <span className="text-[#e8e6e1]">{"•"}</span>

            <button
              type="button"
              onClick={handleClear}
              disabled={!text.trim()}
              className={`transition-colors duration-200 cursor-pointer touch-manipulation font-medium ${
                text.trim()
                  ? "text-[#545454] hover:text-[#b0382b]"
                  : "text-[#dcd9d0] cursor-not-allowed"
              }`}
            >
              {"Clear"}
            </button>

            <span className="text-[#e8e6e1]">{"•"}</span>

            <button
              type="button"
              onClick={handleLeave}
              className="text-[#a39c93] hover:text-[#b0382b] transition-colors duration-200 cursor-pointer touch-manipulation font-medium"
            >
              {"Leave"}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Micro-Footer Area */}
      <footer className="text-center pt-8 pb-4 max-w-md mx-auto w-full space-y-2">
        <p className="font-sans text-[10px] tracking-widest text-[#a39c93] uppercase font-medium">
          {"© 2026 Light Up"}
        </p>
        <div>
          <a
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] text-[#a39c93] hover:text-[#b0382b] underline transition-colors inline-block"
          >
            {SUBSTACK_DOMAIN}
          </a>
        </div>
      </footer>
    </main>
  );
}
