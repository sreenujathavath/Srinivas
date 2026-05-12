"use client";

import { CATEGORIES, QUICK_PROMPTS, QuickPrompt } from "@/lib/types";
import { MessageSquare, Plus, ChevronRight } from "lucide-react";

interface SidebarProps {
  onQuickPrompt: (prompt: string) => void;
  onNewChat: () => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  chatCount: number;
}

export default function Sidebar({
  onQuickPrompt,
  onNewChat,
  selectedCategory,
  onCategoryChange,
  chatCount,
}: SidebarProps) {
  const filtered =
    selectedCategory === "All"
      ? QUICK_PROMPTS
      : QUICK_PROMPTS.filter((p) => p.category === selectedCategory);

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col h-full border-r border-slate-700 shrink-0">
      {/* Logo */}
      <div className="p-5 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold shadow-lg">
            HR
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight">Omni-HR Agent</h1>
            <p className="text-xs text-slate-400">AI-Powered HR Intelligence</p>
          </div>
        </div>
      </div>

      {/* New Chat */}
      <div className="p-3">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors text-sm font-medium"
        >
          <Plus size={16} />
          New Conversation
        </button>
      </div>

      {/* Stats */}
      <div className="px-4 pb-3">
        <div className="bg-slate-800 rounded-lg p-3 flex items-center gap-3">
          <MessageSquare size={16} className="text-indigo-400" />
          <div>
            <p className="text-xs text-slate-400">Messages this session</p>
            <p className="text-sm font-semibold">{chatCount}</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-3 pb-2">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">
          Categories
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onCategoryChange(cat.name)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === cat.name
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">
          Quick Prompts
        </p>
        <div className="space-y-1.5">
          {filtered.map((prompt: QuickPrompt) => (
            <button
              key={prompt.label}
              onClick={() => onQuickPrompt(prompt.prompt)}
              className="w-full text-left flex items-start gap-2.5 px-3 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors group"
            >
              <span className="text-base mt-0.5 shrink-0">{prompt.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {prompt.label}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {prompt.category}
                </p>
              </div>
              <ChevronRight
                size={14}
                className="shrink-0 text-slate-500 group-hover:text-slate-300 mt-1 transition-colors"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">
          15+ years · Google · Amazon · Accenture
        </p>
        <p className="text-xs text-slate-600 text-center mt-0.5">
          UK · US · India · EU Compliance
        </p>
      </div>
    </aside>
  );
}
