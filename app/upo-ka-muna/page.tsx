/* eslint-disable */
"use client";

import React, { useState } from "react";

const SEASON_1_URL = "https://writeletterspostbox.substack.com/p/season-1-huminga-dumaloy-tumindig?r=8lcof0&utm_campaign=post-expanded-share&utm_medium=web";
const SUBSTACK_DOMAIN = "writeletterspostbox.substack.com";

interface PromptItem {
  category: "Huminga" | "Dumaloy" | "Tumindig";
  question: string;
}

const PROMPTS: PromptItem[] = [
  {
    category: "Huminga",
    question: "Pigil ba ang hininga mo sa gusto mong maitawid?",
  },
  {
    category: "Dumaloy",
    question: "Malaya bang gumagalaw ang katawan mo sa pilit mong binubuo?",
  },
  {
    category: "Tumindig",
    question: "Saan mas napupunta ang lakas mo: sa pagtayo mo, o sa pag-alalay sa iba?",
  },
];

export default function UpoKaMunaPage() {
  const [text, setText] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const handleClear = () => {
    setText("");
  };

  return (
    <main className="min-h-screen bg-[#f7f5f0] text-[#2c2c2c] flex flex-col justify-center items-center px-4 py-6 select-none font-sans overflow-hidden">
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

      {/* Main Card Container */}
      <div className="w-full max-w-[360px] sm:max-w-[380px] h-[85vh] max-h-[620px] min-h-[520px] rounded-2xl shadow-sm border border-[#e5e2d9] flex flex-col justify-between relative overflow-hidden bg-[#fbf9f5] text-[#2c2c2c] p-6 animate-fade-in">
        
        {/* Header */}
        <div className="text-center space-y-1 pt-1">
          <h1 className="font-['Poppins'] text-[25px] font-bold text-[#2c2c2c]">
            Upo ka muna.
          </h1>
          <p className="font-['Inter'] text-[13px] text-[#6e685f] leading-snug">
            Isang tahimik na sulok para magbura ng mga salitang hindi kailangang iwan.
          </p>
        </div>

        {/* Prompt Selector Pills */}
        <div className="space-y-2 py-2">
          <p className="font-['Inter'] text-[11px] text-[#8e8880] uppercase tracking-wider text-center">
            Pumili ng gabay (Opsyonal)
          </p>
          <div className="flex flex-col gap-1.5">
            {PROMPTS.map((item, idx) => {
              const isSelected = selectedPrompt === item.question;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPrompt(isSelected ? null : item.question)}
                  className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer font-['Inter'] text-[12.5px] leading-snug ${
                    isSelected
                      ? "bg-[#f2efe9] border-[#b0382b] text-[#2c2c2c] font-medium"
                      : "bg-[#fbf9f5] border-[#e8e4db] text-[#545454] hover:border-[#c5c1b6]"
                  }`}
                >
                  <span className="font-semibold text-[#b0382b] mr-1.5">
                    [{item.category}]
                  </span>
                  {item.question}
                </button>
              );
            })}
          </div>
        </div>

        {/* Text Area */}
        <div className="flex-1 flex flex-col my-1 relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Isulat ang iyong naiisip dito... (Walang mag-iimbak o makakabasa nito.)"
            className="w-full flex-1 p-3.5 rounded-xl border border-[#e5e2d9] bg-[#f7f5f0] text-[#2c2c2c] font-['Inter'] text-[13.5px] leading-relaxed resize-none focus:outline-none focus:border-[#b0382b] transition-colors placeholder:text-[#a39e93] select-text"
          />
        </div>

        {/* Action Controls & Clear Button */}
        <div className="flex justify-between items-center py-2 border-b border-[#e8e4db] font-['Inter'] text-[12px]">
          <span className="text-[#8e8880]">
            {text.trim().length > 0
              ? `${text.trim().split(/\s+/).filter(Boolean).length} salita`
              : "Tahimik na sulat"}
          </span>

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

        {/* Bottom Navigation & Substack Footer */}
        <div className="pt-2 text-center space-y-2 font-['Inter'] text-[11px] text-[#8e8880]">
          <div className="flex justify-center gap-4 font-['Poppins'] text-[13px] font-semibold">
            <a
              href="/go-deeper"
              className="text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity"
            >
              GO DEEPER
            </a>
            <span>•</span>
            <a
              href={SEASON_1_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#b0382b] underline decoration-[#b0382b] underline-offset-4 hover:opacity-80 transition-opacity"
            >
              SEASON 1
            </a>
          </div>

          <div>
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
