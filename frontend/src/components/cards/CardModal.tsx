import { useState } from "react";
import { Flashcard } from "../../lib/api";
import { useCardsStore } from "../../store/cards";

const SYNLANGS = [
  { code: "en" as const, label: "English", flag: "🇬🇧", color: "text-blue-400", border: "border-blue-500" },
  { code: "es" as const, label: "Español", flag: "🇪🇸", color: "text-emerald-400", border: "border-emerald-500" },
  { code: "de" as const, label: "Deutsch", flag: "🇩🇪", color: "text-yellow-400", border: "border-yellow-500" },
  { code: "ru" as const, label: "Русский", flag: "🇷🇺", color: "text-purple-400", border: "border-purple-500" },
];

interface Props { card: Flashcard; onClose: () => void; }

export function CardModal({ card, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<"en"|"es"|"de"|"ru">("en");
  const remove = useCardsStore((s) => s.remove);
  const t = card.data.translations;
  const lang = SYNLANGS.find((l) => l.code === activeTab)!;

  const handleDelete = async () => {
    if (!confirm("Delete this flashcard?")) return;
    await remove(card.id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-xl max-h-[85vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-900 px-6 py-5 border-b border-zinc-800 flex items-start justify-between z-10"
          style={{ background: "linear-gradient(135deg, rgba(124,106,247,0.06), transparent)" }}>
          <div>
            <div className="font-serif text-2xl mb-3">{card.word}</div>
            <div className="flex gap-2 flex-wrap">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-blue-500/20 bg-blue-500/7">
                <span className="font-mono text-xs text-blue-400 font-bold uppercase">🇬🇧 EN</span>
                <div className="w-px h-3.5 bg-zinc-700" />
                <span className="font-serif text-sm text-zinc-100">{t.en || "—"}</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-red-500/20 bg-red-500/7">
                <span className="font-mono text-xs text-red-400 font-bold uppercase">🇹🇷 TR</span>
                <div className="w-px h-3.5 bg-zinc-700" />
                <span className="font-serif text-sm text-zinc-100">{t.tr || "—"}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-zinc-100 transition-colors text-sm ml-4 flex-shrink-0">✕</button>
        </div>

        {/* Divider */}
        <div className="px-6 py-2 bg-zinc-800/40 border-b border-zinc-800 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500">Synonyms &amp; Sentences</span>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-zinc-800">
          {SYNLANGS.map((l) => (
            <button key={l.code} onClick={() => setActiveTab(l.code)}
              className={`flex items-center gap-1.5 px-4 py-3 text-xs font-bold border-b-2 transition-all
                ${activeTab===l.code ? `${l.color} border-current` : "text-zinc-500 border-transparent hover:text-zinc-300"}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />{l.flag} {l.label}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="px-6 py-5">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-600 mb-2">Synonyms</div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {(card.data.synonyms[activeTab]||[]).map((s)=>(
              <span key={s} className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full font-mono text-xs text-zinc-300">{s}</span>
            ))}
          </div>
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-600 mb-2">Example sentences</div>
          {(card.data.sentences[activeTab]||[]).map((s,i)=>(
            <div key={i} className={`px-4 py-3 bg-zinc-800 border-l-2 ${lang.border} rounded-r-lg font-serif text-base leading-relaxed text-zinc-200 mb-2`}>{s}</div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-zinc-800 flex gap-2">
          <button onClick={handleDelete} className="px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm font-bold rounded-lg transition-all">Delete card</button>
        </div>
      </div>
    </div>
  );
}
