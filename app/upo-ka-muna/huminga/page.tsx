/* eslint-disable */
"use client";

import React, { useState, useEffect } from "react";

const DOMAIN_NAME = "writeletterspostbox" + ".substack.com";
const SEASON_1_URL = "https://" + DOMAIN_NAME + "/p/season-1-huminga-dumaloy-tumindig?r=8lcof0&utm_campaign=post-expanded-share&utm_medium=web";

export default function WritingSpacePage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  // Auto-load mula sa device ng reader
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

  // Copy text to clipboard
  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Clear text & return to Substack (RAM Clearance ritual)
  const handleClearAndLeave = () => {
    setText("");
    if (typeof window !== "undefined") {
      localStorage.removeItem("writing_space_text");
    }
    window.location.href = SEASON_1_URL;
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#2c2c2c] flex flex-col justify-center items-center px-4 py-4 select-none font-sans overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap');
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.35s ease-out forwards;
        }
      `}</style>

      {/* Main Card Container (Exact dimensions & proportions of Huminga / Dumaloy / Tumindig / Go Deeper) */}
      <div className="w-full max-w-[350px] h-[80vh] max-h-[580px] min-h-[480px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden transition-all bg-[#fbf9f5] text-[#2c2c2c] p-6 animate-fade-in">
        
        {/* Header Section (Exact PDF text) */}
        <div className="text-center space-y-1 pt-1 z-10">
          <h1 className="font-['Poppins'] text-[24px] font-bold tracking-tight text-[#2c2c2c]">
            Hingang Malalim
          </h1>
          <p className="font-['Inter'] text-[13px] italic text-[#545454] leading-snug">
            Pwede kang matulala, manahimik at mapag isa.
          </p>
        </div>

        {/* Text Area Container (Unlimited length, soft paper borders) */}
        <div className="flex-1 flex flex-col my-3 relative z-10">
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="Type here..."
            className="w-full flex-1 p-3.5 rounded-xl border border-[#e5e2d9] bg-[#f7f5f0] text-[#2c2c2c] font-['Inter'] text-[13.5px] leading-relaxed resize-none focus:outline-none focus:border-[#b0382b] transition-colors placeholder:text-[#a39e93] italic placeholder:not-italic select-text"
          />
        </div>

        {/* Mid-Footer Guidance (Exact PDF text, balanced font hierarchy) */}
        <div className="text-center space-y-0.5 py-1 z-10">
          <p className="font-['Poppins'] text-[14px] font-bold text-[#2c2c2c]">
            Dahan dahan.
          </p>
          <p className="font-['Inter'] text-[12px] italic text-[#545454]">
            At your own pace and time.
          </p>
        </div>

        {/* Calm Action Bar: Balanced colors matching Check-in design */}
        <div className="flex justify-between items-center py-2 border-t border-b border-[#e8e4db] font-['Inter'] text-[12px] my-1 z-10">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text}
            className={`font-medium transition-colors cursor-pointer ${
              text ? "text-[#545454] hover:text-[#2c2c2c]" : "text-[#c5c1b6] cursor-not-allowed"
            }`}
          >
            {copied ? "Nakopya na!" : "Copy text"}
          </button>

          <button
            type="button"
            onClick={handleClearAndLeave}
            className="font-medium text-[#545454] hover:text-[#b0382b] transition-colors cursor-pointer"
          >
            Clear & leave
          </button>
        </div>

        {/* Microfooter (Matching Check-in and Go Deeper footer) */}
        <div className="pt-1 text-center space-y-0.5 font-['Inter'] text-[11px] text-[#8e8880] z-10">
          <p>© 2026 Light Works | Dom Sagaran</p>
          <a
            href={SEASON_1_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[#b0382b] transition-colors inline-block"
          >
            {DOMAIN_NAME}
          </a>
        </div>

      </div>
    </main>
  );
}
