import { useEffect, useState } from "react";
import { useCardsStore } from "../store/cards";
import { Flashcard } from "../lib/api";

const SYNLANGS = [
  { code: "en" as const, label: "English", flag: "🇬🇧", color: "text-blue-400" },
  { code: "es" as const, label: "Español", flag: "🇪🇸", color: "text-emerald-400" },
  { code: "de" as const, label: "Deutsch", flag: "🇩🇪", color: "text-yellow-400" },
  { code: "ru" as const, label: "Русский", flag: "🇷🇺", color: "text-purple-400" },
];

export function Practice() {
  const { cards, fetch } = useCardsStore();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [deck, setDeck] = useState<Flashcard[]>([]);

  useEffect(() => { fetch(); }, [fetch]);
  useEffect(() => { setDeck([...cards]); setIndex(0); }, [cards]);

  if (!deck.length) return (
    <div className="text-center py-24 text-zinc-500">
      <div className="text-4xl mb-3 opacity-30">⟳</div>
      <h3 className="font-serif text-2xl text-zinc-300 mb-1">No cards to practice</h3>
      <p className="font-mono text-sm">Add some words first.</p>
    </div>
  );

  const card = deck[index % deck.length];
  const pct = ((index + 1) / deck.length) * 100;
  const t = card.data.translations;

  const next = () => { setFlipped(false); setTimeout(() => setIndex((i) => (i + 1) % deck.length), 50); };
  const prev = () => { setFlipped(false); setTimeout(() => setIndex((i) => (i - 1 + deck.length) % deck.length), 50); };
  const shuffle = () => {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setDeck(shuffled);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div>
      <h1 className="font-serif text-4xl mb-1">Practice</h1>
      <p className="text-sm text-zinc-500 font-mono mb-6">Tap a card to flip · build your memory</p>

      <div className="flex flex-col items-center gap-5 pt-2">
        {/* Progress */}
        <div className="w-full max-w-lg flex items-center gap-3">
          <div className="flex-1 h-0.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all duration-300"
              style={{ width: `${pct}%`, boxShadow: "0 0 8px rgba(124,106,247,0.4)" }}
            />
          </div>
          <span className="font-mono text-xs text-zinc-500">{index + 1} / {deck.length}</span>
        </div>

        {/* 3D Flip Card */}
        <div
          className="w-full max-w-lg h-72 cursor-pointer"
          style={{ perspective: "1200px" }}
          onClick={() => setFlipped((f) => !f)}
        >
          <div
            className="relative w-full h-full transition-transform duration-[600ms]"
            style={{
              transformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
              style={{
                backfaceVisibility: "hidden",
                background: "linear-gradient(135deg, #14142a, #1c1c38)",
                border: "1px solid rgba(124,106,247,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              <div className="font-serif text-5xl text-zinc-100 mb-4">{card.word}</div>
              <div className="flex gap-2 flex-wrap justify-center mb-3">
                {t.en && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    🇬🇧 {t.en}
                  </span>
                )}
                {t.tr && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-red-500/10 text-red-400 border border-red-500/20">
                    🇹🇷 {t.tr}
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-zinc-600 uppercase tracking-widest mt-1">tap to reveal</span>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 rounded-2xl p-5 overflow-y-auto"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: "#13131a",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              {SYNLANGS.map((lang, i) => {
                const syns = (card.data.synonyms[lang.code] || []).slice(0, 2).join(", ");
                const ex = (card.data.sentences[lang.code] || [])[0] || "";
                return (
                  <div key={lang.code}>
                    {i > 0 && <div className="border-t border-zinc-800 my-3" />}
                    <div className={`font-mono text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5 ${lang.color}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {lang.flag} {lang.label}
                    </div>
                    {syns && <div className={`font-mono text-sm mb-1 ${lang.color}`}>{syns}</div>}
                    {ex && <div className="font-serif text-sm text-zinc-300 leading-relaxed">{ex}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <button onClick={prev} className="px-4 py-2 rounded-lg border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 font-bold text-sm transition-all">← Prev</button>
          <button onClick={shuffle} className="px-4 py-2 rounded-lg border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 font-bold text-sm transition-all">⇄ Shuffle</button>
          <button onClick={next} className="px-4 py-2 rounded-lg border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 font-bold text-sm transition-all">Next →</button>
        </div>
      </div>
    </div>
  );
}
