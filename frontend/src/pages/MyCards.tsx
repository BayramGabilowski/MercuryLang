import { useEffect, useState } from "react";
import { useCardsStore } from "../store/cards";
import { Flashcard } from "../lib/api";
import { CardModal } from "../components/cards/CardModal";

const LANG_SECTIONS = [
  { code: "en" as const, label: "English", flag: "🇬🇧", other: "tr" as const, otherFlag: "🇹🇷", color: "text-blue-400", dot: "bg-blue-400" },
  { code: "tr" as const, label: "Turkish", flag: "🇹🇷", other: "en" as const, otherFlag: "🇬🇧", color: "text-red-400", dot: "bg-red-400" },
];

export function MyCards() {
  const { cards, loading, fetch } = useCardsStore();
  const [selected, setSelected] = useState<Flashcard | null>(null);

  useEffect(() => { fetch(); }, [fetch]);

  if (loading) return (
    <div className="flex items-center justify-center py-24 text-zinc-500 font-mono text-sm">
      <span className="w-6 h-6 border-2 border-zinc-700 border-t-violet-500 rounded-full animate-spin mr-3" />
      Loading cards…
    </div>
  );

  if (!cards.length) return (
    <div className="text-center py-24 text-zinc-500">
      <div className="text-4xl mb-3 opacity-30">◈</div>
      <h3 className="font-serif text-2xl text-zinc-300 mb-1">No cards yet</h3>
      <p className="font-mono text-sm">Add a word to get started.</p>
    </div>
  );

  return (
    <div>
      <h1 className="font-serif text-4xl mb-1">
        My <em className="text-violet-400 not-italic">Flashcards</em>
      </h1>
      <p className="text-sm text-zinc-500 font-mono mb-6">Separated by language · click to review</p>

      {/* Stats */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {[
          { v: cards.length, l: "Words" },
          { v: cards.length * 4 * 2, l: "Sentences" },
          { v: 5, l: "Languages" },
        ].map((s) => (
          <div key={s.l} className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 min-w-[90px]">
            <div className="font-serif text-2xl text-zinc-100">{s.v}</div>
            <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Language sections */}
      {LANG_SECTIONS.map((lang) => (
        <div key={lang.code} className="mb-10">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-zinc-800">
            <span className={`w-2 h-2 rounded-full ${lang.dot}`} />
            <span className={`font-mono text-xs font-bold uppercase tracking-widest ${lang.color}`}>
              {lang.flag} {lang.label}
            </span>
            <span className="ml-auto font-mono text-xs text-zinc-600">{cards.length} word{cards.length !== 1 ? "s" : ""}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {cards.map((card) => {
              const t = card.data.translations;
              const displayWord = t[lang.code] || card.word;
              const otherWord = t[lang.other] || "";
              const synPreview = (card.data.synonyms.en || []).slice(0, 3).join(" · ");

              return (
                <div
                  key={card.id}
                  onClick={() => setSelected(card)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 cursor-pointer hover:border-violet-500/40 hover:-translate-y-0.5 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${lang.dot}`} />
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-wide">{lang.label}</span>
                  </div>
                  <div className="font-serif text-xl mb-1 group-hover:text-violet-300 transition-colors">{displayWord}</div>
                  {otherWord && (
                    <div className="font-mono text-xs text-zinc-500 mb-2">{lang.otherFlag} {otherWord}</div>
                  )}
                  <div className="font-mono text-xs text-zinc-600 line-clamp-2">{synPreview}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {selected && <CardModal card={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
