/* eslint-disable */
"use client";

import React, { useState, useEffect } from "react";

const SEASON_1_URL = "https://writeletterspostbox.substack.com/p/season-1-huminga-dumaloy-tumindig?r=8lcof0&utm_campaign=post-expanded-share&utm_medium=web";
const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";

export default function WritingSpacePage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  // Auto-load private text mula sa device ng user
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("writing_space_text");
      if (saved) setText(saved);
    }
  }, []);

  // Auto-save habang nagta-type (Unli length, 100% private)
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    if (typeof window !== "undefined") {
      localStorage.setItem("writing_space_text", val);
    }
  };

  const handleClear = () => {
    setText("");
    if (typeof window !== "undefined") {
      localStorage.removeItem("writing_space_text");
    }
  };

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#2c2c2c] flex flex-col justify-center items-center px-4 py-8 select-none font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap');
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>

      {/* Main Sanctuary Card Container */}
      <div className="w-full max-w-[360px] sm:max-w-[380px] h-[82vh] max-h-[600px] min-h-[500px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden bg-[#fbf9f5] text-[#2c2c2c] p-6 sm:p-7 animate-fade-in">
        
        {/* Header Section (Exact text from PDF source) */}
        <div className="text-center space-y-2 pt-2">
          <h1 className="font-['Poppins'] text-[26px] font-bold tracking-tight text-[#2c2c2c]">
            Hingang Malalim
          </h1>
          <p className="font-['Inter'] text-[13.5px] italic text-[#545454] leading-relaxed">
            Pwede kang matulala, manahimik at mapag isa.
          </p>
        </div>

        {/* Text Area (Exact placeholder "Type here...", unli length) */}
        <div className="flex-1 flex flex-col my-4 relative">
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="Type here..."
            className="w-full flex-1 p-4 rounded-xl border border-[#e5e2d9] bg-[#f7f5f0] text-[#2c2c2c] font-['Inter'] text-[14px] leading-relaxed resize-none focus:outline-none focus:border-[#b0382b] transition-colors placeholder:text-[#a39e93] italic placeholder:not-italic select-text"
          />
        </div>

        {/* Mid-Footer Guidance (Exact text from PDF source) */}
        <div className="text-center space-y-0.5 py-1">
          <p className="font-['Poppins'] text-[15px] font-bold text-[#2c2c2c]">
            Dahan dahan.
          </p>
          <p className="font-['Inter'] text-[12.5px] italic text-[#6e685f]">
            At your own pace and time.
          </p>
        </div>

        {/* Action Controls: Word count, Copy, Clear */}
        <div className="flex justify-between items-center py-2.5 border-t border-b border-[#e8e4db] font-['Inter'] text-[12px] my-2">
          <span className="text-[#8e8880]">
            {text.trim().length > 0
              ? `${text.trim().split(/\s+/).filter(Boolean).length} salita`
              : "Tahimik na sulat"}
          </span>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!text}
              className={`font-medium transition-colors cursor-pointer ${
                text ? "text-[#545454] hover:text-[#2c2c2c]" : "text-[#c5c1b6] cursor-not-allowed"
              }`}
            >
              {copied ? "Nakopya na!" : "Kopyahin"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              disabled={!text}
              className={`font-medium transition-colors cursor-pointer ${
                text ? "text-[#b0382b] hover:opacity-80" : "text-[#c5c1b6] cursor-not-allowed"
              }`}
            >
              Bura (Clear)
            </button>
          </div>
        </div>

        {/* Microfooter (Exact text from PDF source) */}
        <div className="pt-1 text-center space-y-1.5 font-['Inter'] text-[11px] text-[#8e8880]">
          <div className="flex justify-center items-center gap-3 font-['Poppins'] text-[12.5px] font-semibold">
            <a
              href="/go-deeper"
              className="text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity"
            >
              GO DEEPER
            </a>
            <span className="text-[#dcd9d0]">•</span>
            <a
              href={SEASON_1_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity"
            >
              SEASON 1
            </a>
          </div>

          <div className="space-y-0.5">
            <p>© 2026 Light Works | Dom Sagaran</p>
            <a
              href={SEASON_1_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#b0382b] transition-colors"
            >
              {SUBSTACK_DOMAIN}
            </a>
          </div>
        </div>

      </div>
    </main>
  );
}
