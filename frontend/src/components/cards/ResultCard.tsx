import { useState } from "react";
import { EnrichResult } from "../../lib/api";

const SYNLANGS = [
  { code: "en" as const, label: "English", flag: "🇬🇧", borderColor: "border-blue-500",  dotColor: "bg-blue-400",    activeColor: "text-blue-400",    activeBorder: "border-b-blue-400" },
  { code: "es" as const, label: "Español", flag: "🇪🇸", borderColor: "border-emerald-500", dotColor: "bg-emerald-400", activeColor: "text-emerald-400", activeBorder: "border-b-emerald-400" },
  { code: "de" as const, label: "Deutsch", flag: "🇩🇪", borderColor: "border-yellow-500", dotColor: "bg-yellow-400",  activeColor: "text-yellow-400",  activeBorder: "border-b-yellow-400" },
  { code: "ru" as const, label: "Русский", flag: "🇷🇺", borderColor: "border-purple-500", dotColor: "bg-purple-400",  activeColor: "text-purple-400",  activeBorder: "border-b-purple-400" },
];

interface Props {
  word: string;
  data: EnrichResult;
  onSave: () => void;
  onClear: () => void;
}

export function ResultCard({ word, data, onSave, onClear }: Props) {
  const [activeTab, setActiveTab] = useState<"en" | "es" | "de" | "ru">("en");
  const t = data.translations;
  const activeLang = SYNLANGS.find((l) => l.code === activeTab)!;
  const syns = data.synonyms[activeTab] || [];
  const sents = data.sentences[activeTab] || [];

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden">
      {/* Header — word + EN/TR translations */}
      <div className="px-6 py-5 border-b border-zinc-800"
        style={{ background: "linear-gradient(135deg, rgba(124,106,247,0.08), rgba(248,113,113,0.04))" }}>
        <div className="font-serif text-3xl mb-4">{word}</div>
        <div className="flex gap-2 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-blue-500/20 bg-blue-500/7">
            <span className="font-mono text-xs text-blue-400 font-bold tracking-widest uppercase">🇬🇧 English</span>
            <div className="w-px h-4 bg-zinc-700" />
            <span className="font-serif text-base text-zinc-100">{t.en || "—"}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-red-500/20 bg-red-500/7">
            <span className="font-mono text-xs text-red-400 font-bold tracking-widest uppercase">🇹🇷 Turkish</span>
            <div className="w-px h-4 bg-zinc-700" />
            <span className="font-serif text-base text-zinc-100">{t.tr || "—"}</span>
          </div>
        </div>
      </div>

      {/* Divider label */}
      <div className="px-6 py-2 bg-zinc-800/50 border-b border-zinc-800 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500">Synonyms &amp; Sentences</span>
      </div>

      {/* Language tabs */}
      <div className="flex border-b border-zinc-800">
        {SYNLANGS.map((l) => (
          <button
            key={l.code}
            onClick={() => setActiveTab(l.code)}
            className={`flex items-center gap-1.5 px-4 py-3 text-xs font-bold font-sans border-b-2 transition-all
              ${activeTab === l.code
                ? `${l.activeColor} ${l.activeBorder}`
                : "text-zinc-500 border-b-transparent hover:text-zinc-300"
              }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${l.dotColor}`} />
            {l.flag} {l.label}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="px-6 py-5">
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-600 mb-2">Synonyms</div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {syns.length ? syns.map((s) => (
            <span key={s} className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full font-mono text-xs text-zinc-300">{s}</span>
          )) : <span className="text-zinc-600 text-sm font-mono">—</span>}
        </div>
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-600 mb-2">Example sentences</div>
        {sents.map((s, i) => (
          <div key={i} className={`px-4 py-3 bg-zinc-800 border-l-2 ${activeLang.borderColor} rounded-r-lg font-serif text-base leading-relaxed text-zinc-200 mb-2`}>
            {s}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-800/30 flex gap-2">
        <button onClick={onSave} className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold rounded-lg transition-colors">
          ✦ Save as Flashcard
        </button>
        <button onClick={onClear} className="px-4 py-2 border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 text-sm font-bold rounded-lg transition-all">
          Clear
        </button>
      </div>
    </div>
  );
}
