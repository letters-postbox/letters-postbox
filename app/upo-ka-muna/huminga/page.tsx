/* eslint-disable */
"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";

const SEASON_1_URL = "https://writeletterspostbox.substack.com/p/season-1-huminga-dumaloy-tumindig?r=8lcof0&utm_campaign=post-expanded-share&utm_medium=web";
const SUBSTACK_DOMAIN = "[suspicious link removed]";

interface ThresholdInfo {
  title: string;
  subtitle: string;
  question: string;
}

const THRESHOLDS: Record<string, ThresholdInfo> = {
  huminga: {
    title: "Huminga",
    subtitle: "Holding breath. Standing at the edge.",
    question: "Pigil ba ang hininga mo sa gusto mong maitawid?",
  },
  dumaloy: {
    title: "Dumaloy",
    subtitle: "Hands in the clay. Shaping without forcing.",
    question: "Malaya bang gumagalaw ang katawan mo sa pilit mong binubuo?",
  },
  tumindig: {
    title: "Tumindig",
    subtitle: "Roots in the dark. Anchoring deep beneath the surface.",
    question: "Saan mas napupunta ang lakas mo: sa pagtayo mo, o sa pag-alalay sa iba?",
  },
};

export default function WritingSpaceCategoryPage() {
  const params = useParams();
  const rawCategory = (params?.category as string)?.toLowerCase() || "huminga";
  const initialKey = THRESHOLDS[rawCategory] ? rawCategory : "huminga";

  const [activeKey, setActiveKey] = useState<string>(initialKey);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  // Awtomatikong i-load ang dating sinulat sa device ng user para sa napiling category
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`writing_space_${activeKey}`);
      setText(saved || "");
    }
  }, [activeKey]);

  // Awtomatikong i-save sa browser localStorage ng user habang nagta-type
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    if (typeof window !== "undefined") {
      localStorage.setItem(`writing_space_${activeKey}`, val);
    }
  };

  const handleClear = () => {
    setText("");
    if (typeof window !== "undefined") {
      localStorage.removeItem(`writing_space_${activeKey}`);
    }
  };

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeData = THRESHOLDS[activeKey] || THRESHOLDS.huminga;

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
        
        {/* Header Section */}
        <div className="text-center space-y-1 pt-1">
          <h1 className="font-['Poppins'] text-[24px] font-bold text-[#2c2c2c]">
            Upo ka muna.
          </h1>
          <p className="font-['Inter'] text-[12px] text-[#6e685f] leading-snug">
            Isang tahimik na sulok para sa iyong saloobin.
          </p>
        </div>

        {/* Category Switcher Pills */}
        <div className="space-y-2 py-2">
          <div className="flex justify-center gap-1.5 bg-[#f2efe9] p-1 rounded-xl border border-[#e8e4db]">
            {(Object.keys(THRESHOLDS) as Array<keyof typeof THRESHOLDS>).map((key) => {
              const isActive = activeKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveKey(key)}
                  className={`flex-1 py-1.5 rounded-lg font-['Poppins'] text-[12px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#fbf9f5] text-[#b0382b] shadow-xs"
                      : "text-[#8e8880] hover:text-[#2c2c2c]"
                  }`}
                >
                  {THRESHOLDS[key].title}
                </button>
              );
            })}
          </div>

          {/* Active Question Prompt Box */}
          <div className="bg-[#f7f5f0] p-3 rounded-xl border border-[#e5e2d9] text-left space-y-1">
            <span className="font-['Inter'] text-[10.5px] font-bold tracking-wider uppercase text-[#b0382b] block">
              {activeData.title} • {activeData.subtitle}
            </span>
            <p className="font-['Inter'] text-[13px] font-medium text-[#2c2c2c] leading-snug">
              "{activeData.question}"
            </p>
          </div>
        </div>

        {/* Text Area (Unlimited length) */}
        <div className="flex-1 flex flex-col my-1 relative">
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="Isulat ang iyong naiisip dito... (Awtomatikong naka-save sa device mo lamang.)"
            className="w-full flex-1 p-3.5 rounded-xl border border-[#e5e2d9] bg-[#f7f5f0] text-[#2c2c2c] font-['Inter'] text-[13.5px] leading-relaxed resize-none focus:outline-none focus:border-[#b0382b] transition-colors placeholder:text-[#a39e93] select-text"
          />
        </div>

        {/* Action Controls: Word count, Copy, Clear */}
        <div className="flex justify-between items-center py-2 border-b border-[#e8e4db] font-['Inter'] text-[12px]">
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
