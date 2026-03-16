import { NavLink } from "react-router-dom";
import { useCardsStore } from "../../store/cards";

const navItems = [
  { to: "/", icon: "✦", label: "Add Word" },
  { to: "/cards", icon: "◈", label: "My Cards" },
  { to: "/practice", icon: "⟳", label: "Practice" },
];

export function Sidebar() {
  const cards = useCardsStore((s) => s.cards);

  return (
    <aside className="w-52 min-w-52 bg-zinc-900 border-r border-zinc-800 flex flex-col py-5">
      {/* Brand */}
      <div className="px-5 pb-5 mb-5 border-b border-zinc-800">
        <div className="text-lg font-black tracking-tight">
          Mercury<span className="text-violet-400">Lang</span>
        </div>
        <div className="font-mono text-xs text-zinc-500 uppercase tracking-widest mt-0.5">Vocabulary</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-lg mb-1 text-sm font-semibold transition-all border
              ${isActive
                ? "text-zinc-100 bg-zinc-800 border-zinc-700"
                : "text-zinc-500 border-transparent hover:text-zinc-300 hover:bg-zinc-800/50"
              }`
            }
          >
            <span className="w-4 text-center">{item.icon}</span>
            <span>{item.label}</span>
            {item.to === "/cards" && cards.length > 0 && (
              <span className="ml-auto bg-violet-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {cards.length}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Language pills */}
      <div className="px-5 pt-4 border-t border-zinc-800">
        <div className="font-mono text-xs text-zinc-600 uppercase tracking-widest mb-2">Languages</div>
        <div className="flex flex-wrap gap-1">
          {[
            { code: "en", color: "text-blue-400 border-blue-500/20 bg-blue-500/10" },
            { code: "tr", color: "text-red-400 border-red-500/20 bg-red-500/10" },
            { code: "es", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" },
            { code: "de", color: "text-yellow-400 border-yellow-500/20 bg-yellow-500/10" },
            { code: "ru", color: "text-purple-400 border-purple-500/20 bg-purple-500/10" },
          ].map((l) => (
            <span key={l.code} className={`px-1.5 py-0.5 rounded font-mono text-xs font-semibold border ${l.color}`}>
              {l.code.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
