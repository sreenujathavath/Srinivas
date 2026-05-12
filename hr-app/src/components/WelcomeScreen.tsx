"use client";

import { QUICK_PROMPTS } from "@/lib/types";

interface WelcomeScreenProps {
  onQuickPrompt: (prompt: string) => void;
}

const FEATURED = QUICK_PROMPTS.slice(0, 4);

export default function WelcomeScreen({ onQuickPrompt }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
      {/* Hero */}
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-xl mb-6">
        HR
      </div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
        Omni-HR Intelligence Agent
      </h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-lg mb-2 text-sm leading-relaxed">
        Global Senior HR Business Partner & AI Architect with 15+ years experience across Google, Amazon, and Accenture.
      </p>
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {["UK", "US", "India", "EU"].map((j) => (
          <span
            key={j}
            className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700"
          >
            {j} Compliance
          </span>
        ))}
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-2 gap-4 max-w-2xl w-full mb-10">
        {[
          { icon: "📋", title: "Policy Drafting", desc: "HR policies, handbooks, contracts, offer letters" },
          { icon: "⚖️", title: "Legal Compliance", desc: "Multi-jurisdiction labor law guidance" },
          { icon: "🎯", title: "Talent Acquisition", desc: "Interview guides, JDs, recruitment strategy" },
          { icon: "🌱", title: "Performance Mgmt", desc: "PIPs, coaching scripts, appraisal templates" },
        ].map((f) => (
          <div
            key={f.title}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-left shadow-sm"
          >
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm mb-1">{f.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Quick prompt suggestions */}
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Try a quick prompt
      </p>
      <div className="grid grid-cols-2 gap-2 max-w-2xl w-full">
        {FEATURED.map((p) => (
          <button
            key={p.label}
            onClick={() => onQuickPrompt(p.prompt)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-left hover:border-indigo-400 hover:shadow-md transition-all group"
          >
            <span className="text-lg">{p.icon}</span>
            <span className="text-sm text-slate-600 dark:text-slate-300 font-medium group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
              {p.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
