"use client";

import { useState } from "react";
import { Hero } from "@/lib/draftEngine";

interface HeroModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (heroId: number) => void;
  heroes: Hero[];
  draftedHeroIds: number[];
  title?: string;
}

export default function HeroModal({ isOpen, onClose, onSelect, heroes, draftedHeroIds, title = "Pilih Hero" }: HeroModalProps) {
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const filteredHeroes = heroes.filter(h => 
    h.name && h.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/90 backdrop-blur-md" onClick={onClose}>
      <div 
        className="w-full h-[90vh] sm:h-auto sm:max-h-[85vh] max-w-4xl bg-[#09090b] sm:border border-zinc-800 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-zinc-800 flex items-center gap-4 bg-zinc-900/50">
          <div className="flex-1 bg-black border border-zinc-700/50 rounded-xl px-4 py-3 flex items-center gap-3 focus-within:border-blue-500/50 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <span className="text-xl text-zinc-500">🔍</span>
            <input
              type="text"
              placeholder="Cari hero..."
              autoFocus
              className="flex-1 bg-transparent border-none outline-none text-lg sm:text-xl font-bold text-white placeholder-zinc-600 w-full"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-xl bg-red-950/30 border border-red-900/30 hover:bg-red-600 flex items-center justify-center text-red-500 hover:text-white transition-all shrink-0">
            <span className="text-xl font-black">✕</span>
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4 bg-[#09090b]">
          {filteredHeroes.map(hero => {
            const isDrafted = draftedHeroIds.includes(hero.id);
            const iconUrl = hero.icons?.round;

            return (
              <button
                key={hero.id}
                disabled={isDrafted}
                onClick={() => {
                  onSelect(hero.id);
                  onClose();
                  setSearch("");
                }}
                className={`group flex flex-col items-center gap-2 transition-all ${isDrafted ? 'opacity-20 cursor-not-allowed grayscale' : 'hover:scale-105 active:scale-95'}`}
              >
                <div className="w-[70px] h-[70px] sm:w-[80px] sm:h-[80px] rounded-xl bg-zinc-900 border-2 border-zinc-800 group-hover:border-blue-500 overflow-hidden flex items-center justify-center flex-shrink-0 transition-colors shadow-lg">
                  {iconUrl ? (
                    <img src={iconUrl} alt={hero.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-sm font-black uppercase text-zinc-600 group-hover:text-blue-500 transition-colors">
                      {hero.name.substring(0, 3)}
                    </span>
                  )}
                </div>
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-zinc-400 truncate w-full text-center group-hover:text-blue-400 transition-colors">{hero.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
