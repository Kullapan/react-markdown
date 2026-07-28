import React from 'react';
import { FileText, Sparkles, Server, Cpu } from 'lucide-react';

interface HeaderProps {
  onOpenSummary: () => void;
  isSummaryCached: boolean;
  isFetchingSummary: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSummary,
  isSummaryCached,
  isFetchingSummary,
}) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-6 py-4 shadow-xs backdrop-blur-md">
      {/* Brand & Title */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-md shadow-indigo-500/20">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              DocuMind AI
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-700/10 ring-inset">
              <Cpu className="h-3 w-3" /> React 18 + Vite
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-700/10 ring-inset">
              <Server className="h-3 w-3" /> Kotlin Spring Boot
            </span>
          </div>
          <p className="text-xs text-slate-500">
            PDF Inline Document Rendering & Real API Response Inspector
          </p>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSummary}
          disabled={isFetchingSummary}
          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:opacity-95 hover:shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50"
        >
          <Sparkles className={`h-4 w-4 transition-transform group-hover:rotate-12 ${isFetchingSummary ? 'animate-spin' : ''}`} />
          <span>{isFetchingSummary ? 'Fetching Response...' : 'View AI Summary & API Response'}</span>

          {/* Cached State Badge */}
          {isSummaryCached && !isFetchingSummary && (
            <span className="ml-1 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-bold text-white">
              CACHED
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
