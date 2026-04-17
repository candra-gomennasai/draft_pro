"use client";

import { useState, useMemo } from "react";
import heroesData from "@/data/heroes.json";
import { Hero, DraftState, calculateDraftScore, Lane, isHeroInLane, ScoringMode } from "@/lib/draftEngine";
import HeroModal from "@/components/HeroModal";

const ALL_LANES: Lane[] = ['EXP Lane', 'Jungle', 'Mid Lane', 'Gold Lane', 'Roam'];
const FILTER_LANES: Lane[] = ['All', ...ALL_LANES];
const LANE_SHORT: Record<string, string> = {
  'EXP Lane': 'EXP', 'Jungle': 'Jungle', 'Mid Lane': 'Mid', 'Gold Lane': 'Gold', 'Roam': 'Roam', 'All': 'All Roles'
};

export default function DraftAssistantPage() {
  const [mode, setMode] = useState<ScoringMode>('Deep');
  const [draft, setDraft] = useState<DraftState>({
    allies: [null, null, null, null, null],
    enemies: [null, null, null, null, null],
    allyLanes: [...ALL_LANES],
    enemyLanes: [...ALL_LANES],
    bans: Array(10).fill(null),
    isSimulation: false,
    currentTurn: 0,
    firstPickTeam: 'allies',
  });
  const [activeLane, setActiveLane] = useState<Lane>('All');
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'allies' | 'enemies' | null;
    slotIndex: number | null;
  }>({ isOpen: false, type: null, slotIndex: null });

  const heroes = heroesData as Hero[];

  const scoredHeroes = useMemo(() => {
    return heroes
      .filter(hero => isHeroInLane(hero, activeLane))
      .map(hero => calculateDraftScore(hero, draft, heroes, mode, activeLane))
      .sort((a, b) => b.totalScore - a.totalScore);
  }, [draft, heroes, activeLane, mode]);

  const handleSelectHero = (heroId: number) => {
    if (modalState.type && modalState.slotIndex !== null) {
      setDraft(prev => {
        const nextDraft = { ...prev };
        if (modalState.type === 'allies') nextDraft.allies[modalState.slotIndex!] = heroId;
        else if (modalState.type === 'enemies') nextDraft.enemies[modalState.slotIndex!] = heroId;
        return nextDraft;
      });
    }
  };

  const handleToggleLane = (type: 'allies' | 'enemies', index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDraft(prev => {
      const nextDraft = { ...prev };
      const lanes = type === 'allies' ? [...nextDraft.allyLanes] : [...nextDraft.enemyLanes];
      const nextIndex = (ALL_LANES.indexOf(lanes[index]) + 1) % ALL_LANES.length;
      lanes[index] = ALL_LANES[nextIndex];
      if (type === 'allies') nextDraft.allyLanes = lanes;
      else nextDraft.enemyLanes = lanes;
      return nextDraft;
    });
  };

  const handleClearSlot = (type: 'allies' | 'enemies', index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setDraft(prev => {
      const nextDraft = { ...prev };
      if (type === 'allies') nextDraft.allies[index] = null;
      else if (type === 'enemies') nextDraft.enemies[index] = null;
      return nextDraft;
    });
  };

  const handleRecommendationClick = (heroId: number, suggestedLane?: string) => {
    const targetType = modalState.type || 'allies';
    const laneArray = targetType === 'allies' ? draft.allyLanes : draft.enemyLanes;
    const heroArray = targetType === 'allies' ? draft.allies : draft.enemies;

    const normLane = suggestedLane
      ? ALL_LANES.find(l => l.toLowerCase() === suggestedLane.toLowerCase())
      : undefined;

    let targetSlot = normLane !== undefined
      ? laneArray.findIndex((l, i) => l === normLane && heroArray[i] === null)
      : -1;

    if (modalState.slotIndex !== null) targetSlot = modalState.slotIndex;
    if (targetSlot === -1) targetSlot = heroArray.findIndex(id => id === null);

    if (targetSlot !== -1) {
      setDraft(prev => {
        const nextDraft = { ...prev };
        if (targetType === 'allies') nextDraft.allies[targetSlot] = heroId;
        else nextDraft.enemies[targetSlot] = heroId;
        return nextDraft;
      });
      setModalState({ isOpen: false, type: null, slotIndex: null });
    }
  };

  const resetDraft = () => {
    setDraft({
      allies: [null, null, null, null, null],
      enemies: [null, null, null, null, null],
      allyLanes: [...ALL_LANES],
      enemyLanes: [...ALL_LANES],
      bans: Array(10).fill(null),
      isSimulation: false,
      currentTurn: 0,
      firstPickTeam: 'allies',
    });
  };

  const draftedHeroIds = [...draft.allies, ...draft.enemies].filter(id => id !== null) as number[];
  const hasPicks = draftedHeroIds.length > 0;

  const renderSlot = (type: 'allies' | 'enemies', index: number) => {
    const heroId = draft[type][index];
    const hero = heroId ? heroes.find(h => h.id === heroId) : null;
    const lane = type === 'allies' ? draft.allyLanes[index] : draft.enemyLanes[index];
    const isAlly = type === 'allies';

    return (
      <div className="flex flex-col items-center gap-3 w-[72px] sm:w-[90px] md:w-[110px]" key={`${type}-${index}`}>
        <div
          onClick={() => setModalState({ isOpen: true, type, slotIndex: index })}
          className={`
            relative w-full aspect-square
            border border-white/10 cursor-pointer
            flex items-center justify-center
            transition-all duration-300 group
            rounded-2xl
            ${isAlly
              ? 'bg-blue-500/5 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]'
              : 'bg-red-500/5 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]'}
          `}
        >
          {hero ? (
            <>
              {hero.icons?.round
                ? <img src={hero.icons.round} alt={hero.name} className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500" />
                : <span className="text-xs font-bold text-white text-center px-1 leading-tight">{hero.name}</span>
              }
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                <button
                  onClick={(e) => handleClearSlot(type, index, e)}
                  className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-xl font-black text-white hover:bg-red-500 hover:scale-110 transition-transform shadow-lg"
                >✕</button>
              </div>
            </>
          ) : (
            <span className={`text-4xl font-light ${isAlly ? 'text-blue-600/50' : 'text-red-600/50'} group-hover:text-white transition-colors group-hover:scale-125 duration-300`}>+</span>
          )}
        </div>

        <button
          onClick={(e) => handleToggleLane(type, index, e)}
          className={`
            w-full py-1.5 px-1 text-[11px] sm:text-xs md:text-sm font-black uppercase tracking-wider
            transition-all cursor-pointer leading-tight rounded-md select-none
            ${isAlly
              ? 'bg-blue-950/40 text-blue-400 hover:bg-blue-600 hover:text-white'
              : 'bg-red-950/40 text-red-400 hover:bg-red-600 hover:text-white'}
          `}
        >
          {LANE_SHORT[lane] || lane.split(' ')[0]}
        </button>
      </div>
    );
  };

  return (
    <div className="py-12 sm:py-20 flex flex-col gap-10">
      {/* Action Bar (Mode Toggle & Reset) */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="text-2xl font-black italic uppercase text-white tracking-tighter">Sesi Draf</h2>
            <div className="h-1 w-12 bg-blue-600 mt-1 rounded-full"></div>
          </div>
         
         <div className="flex items-center gap-3">
            <div className="flex items-center bg-zinc-900/40 border border-white/5 rounded-full p-0.5 relative">
              {(['Simple', 'Deep'] as ScoringMode[]).map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`relative z-10 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                    mode === m ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'
                  }`}
                >
                  {mode === m && (
                    <div className="absolute inset-0 bg-blue-600 rounded-full -z-10 shadow-[0_2px_10px_rgba(37,99,235,0.3)]"></div>
                  )}
                  {m}
                </button>
              ))}
            </div>

            <button
              onClick={resetDraft}
              className="px-4 py-2 bg-red-950/20 text-red-500 border border-red-900/30 hover:bg-red-600 hover:text-white transition-all rounded-full flex items-center justify-center shrink-0"
              title="Reset Draft"
            >
              <span className="text-[10px] font-black uppercase tracking-widest px-1">Reset</span>
            </button>
          </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex flex-col gap-10">
        <section className="relative">
          <div className="flex flex-col xl:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center gap-6 flex-1 w-full">
              <div className="flex items-center gap-2 opacity-40">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                <p className="text-[10px] text-white uppercase font-black tracking-[0.3em]">Kekuatan Teman</p>
              </div>
              <div className="flex gap-4 sm:gap-6 justify-center flex-wrap w-full">
                {[0, 1, 2, 3, 4].map(i => renderSlot('allies', i))}
              </div>
            </div>

            <div className="flex items-center gap-4 w-full xl:w-auto opacity-20">
               <div className="h-px bg-white flex-1 xl:w-8"></div>
               <span className="text-xs font-black italic tracking-widest text-white">VS</span>
               <div className="h-px bg-white flex-1 xl:w-8"></div>
            </div>

            <div className="flex flex-col items-center gap-6 flex-1 w-full">
              <div className="flex items-center gap-2 opacity-40">
                <p className="text-[10px] text-white uppercase font-black tracking-[0.3em]">Ancaman Lawan</p>
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
              </div>
              <div className="flex gap-4 sm:gap-6 justify-center flex-wrap w-full">
                {[0, 1, 2, 3, 4].map(i => renderSlot('enemies', i))}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          {hasPicks ? (
            <div className="bg-[#121214]/50 backdrop-blur-md border border-zinc-800/50 rounded-3xl p-5 sm:p-8 xl:p-10 shadow-2xl overflow-visible">
              <div className="flex flex-col gap-6 mb-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-1 h-8 rounded-full bg-blue-600"></div>
                    <div className="flex flex-col">
                      <h2 className="text-lg sm:text-xl font-black uppercase tracking-tighter text-white leading-none">Analisis Taktis</h2>
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Skor Draf Real-time</span>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#121214] to-transparent z-10 sm:hidden pointer-events-none"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#121214] to-transparent z-10 sm:hidden pointer-events-none"></div>
                  
                  <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:overflow-visible sm:flex-wrap">
                    {FILTER_LANES.map(lane => (
                      <button
                        key={lane}
                        onClick={() => setActiveLane(lane)}
                        className={`whitespace-nowrap flex-shrink-0 px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
                          activeLane === lane
                            ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                            : 'bg-zinc-900/60 text-zinc-500 border-white/5 hover:border-white/10 hover:text-white'
                        }`}
                      >
                        {LANE_SHORT[lane]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scoredHeroes.slice(0, 15).map((scoredHero) => {
                  if (draftedHeroIds.includes(scoredHero.hero.id)) return null;
                  const score = scoredHero.totalScore;
                  const isPositive = score > 0;
                  
                  return (
                    <div
                      key={scoredHero.hero.id}
                      onClick={() => handleRecommendationClick(scoredHero.hero.id, scoredHero.suggestedLane)}
                      className="group relative flex flex-col p-4 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-blue-500/30 hover:bg-zinc-800/60 transition-all cursor-pointer overflow-hidden backdrop-blur-sm active:scale-[0.97]"
                    >
                      <div className={`absolute -right-4 -top-4 w-24 h-24 blur-[40px] rounded-full transition-opacity opacity-0 group-hover:opacity-20 ${isPositive ? 'bg-blue-500' : 'bg-red-500'}`}></div>

                      <div className="flex gap-4 relative z-10">
                        <div className="relative flex-shrink-0">
                          <div className={`w-16 h-16 rounded-xl overflow-hidden border transition-colors ${isPositive ? 'border-blue-500/20' : 'border-red-500/20'} group-hover:border-white/20`}>
                            <img src={scoredHero.hero.icons?.round} alt={scoredHero.hero.name} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-center py-0.5">
                          <div className="flex items-center gap-2 mb-1.5">
                            <h3 className="text-sm font-black text-white uppercase tracking-tight truncate">{scoredHero.hero.name}</h3>
                            <span className="text-[8px] opacity-30 font-black uppercase tracking-[0.2em]">{scoredHero.hero.role[0]}</span>
                          </div>
                          <div className="flex flex-col gap-1">
                            {scoredHero.details.slice(0, 2).map((d, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 overflow-hidden">
                                <div className={`w-1 h-1 rounded-full flex-shrink-0 ${d.score > 0 ? 'bg-blue-400' : 'bg-red-400'}`}></div>
                                <span className="text-[10px] font-bold text-zinc-500 leading-none truncate">
                                  {d.reason}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col items-end justify-center pl-2">
                          <span className={`text-2xl font-black italic tracking-tighter tabular-nums ${isPositive ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]' : 'text-red-400'}`}>
                            {isPositive ? `+${score.toFixed(1)}` : score.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed border-zinc-800 bg-[#121214]/30 rounded-3xl shadow-xl">
              <div className="w-20 h-2 mx-auto mb-6 flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-700 shadow-inner"></div>
              <p className="text-sm border border-zinc-700 bg-zinc-800/50 inline-block px-5 py-2 rounded-full text-zinc-400 font-black uppercase tracking-widest mb-4">Menunggu Data Draf</p>
              <p className="text-xs font-medium text-zinc-600 tracking-wide max-w-[240px] mx-auto leading-relaxed">Pilih hero untuk Tim Teman atau Tim Lawan untuk memulai mesin analisis taktis.</p>
            </div>
          )}
        </section>
      </div>

      <HeroModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, type: null, slotIndex: null })}
        onSelect={handleSelectHero}
        heroes={heroes}
        draftedHeroIds={draftedHeroIds}
      />
    </div>
  );
}
