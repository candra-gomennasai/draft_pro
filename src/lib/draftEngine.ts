export interface Hero {
  id: number;
  name: string;
  role: string[];
  lane?: string[];
  icons?: {
    round: string;
    rectangle: string;
  };
  counters: number[];
  counteredBy: number[];
  synergy: number[];
  antiSynergy: number[];
  metaTier?: 'S' | 'A' | 'B';
}

export type Lane = 'EXP Lane' | 'Gold Lane' | 'Mid Lane' | 'Jungle' | 'Roam' | 'All';

export interface DraftState {
  allies: (number | null)[];
  enemies: (number | null)[];
  allyLanes: Lane[]; // Length 5
  enemyLanes: Lane[]; // Length 5
  bans: (number | null)[];
  isSimulation: boolean;
  currentTurn: number; 
  firstPickTeam: 'allies' | 'enemies';
}

export interface ScoreDetail {
  score: number;
  reason: string;
  type: 'counter' | 'countered_by' | 'synergy' | 'anti_synergy' | 'composition' | 'meta' | 'phase';
}

export interface HeroScore {
  hero: Hero;
  totalScore: number;
  details: ScoreDetail[];
  suggestedLane?: string;
}

export type ScoringMode = 'Simple' | 'Deep';

export function calculateDraftScore(
  hero: Hero, 
  draft: DraftState, 
  allHeroes: Hero[], 
  mode: ScoringMode = 'Deep',
  currentFilter: Lane = 'All'
): HeroScore {
  let score = 0;
  const details: ScoreDetail[] = [];

  const getHeroName = (id: number) => allHeroes.find(h => h.id === id)?.name || 'Unknown';

  // Helper for case-insensitive lane comparison
  const normalize = (l: string) => l.toLowerCase().trim();

  // 1. Basic Relationships
  const counterWeight = mode === 'Deep' ? 1.5 : 1.0;
  draft.enemies.forEach(enemyId => {
    if (enemyId && hero.counters && hero.counters.includes(enemyId)) {
      score += counterWeight;
      details.push({ score: counterWeight, reason: `Counters ${getHeroName(enemyId)}`, type: 'counter' });
    }
  });

  draft.enemies.forEach(enemyId => {
    if (enemyId && hero.counteredBy && hero.counteredBy.includes(enemyId)) {
      score -= counterWeight;
      details.push({ score: -counterWeight, reason: `Countered by ${getHeroName(enemyId)}`, type: 'countered_by' });
    }
  });

  const synergyWeight = mode === 'Deep' ? 0.5 : 0.1;
  draft.allies.forEach(allyId => {
    if (allyId && hero.synergy && hero.synergy.includes(allyId)) {
      score += synergyWeight;
      details.push({ score: synergyWeight, reason: `Synergy with ${getHeroName(allyId)}`, type: 'synergy' });
    }
  });

  // 2. Advanced Composition Logic
  if (mode === 'Deep') {
    const allyHeroes = draft.allies.map(id => allHeroes.find(h => h.id === id)).filter(Boolean) as Hero[];
    const roles = allyHeroes.flatMap(h => h.role);
    
    // Frontline Check
    const hasFrontline = roles.some(r => r.toLowerCase() === 'tank' || r.toLowerCase() === 'fighter');
    if (!hasFrontline && (hero.role.includes('Tank') || hero.role.includes('Fighter'))) {
       score += 0.7;
       details.push({ score: 0.7, reason: 'Team Needs Frontline', type: 'composition' });
    }

    // Magic Balance Check
    const hasMagic = roles.some(r => r.toLowerCase() === 'mage');
    if (!hasMagic && hero.role.includes('Mage')) {
       score += 0.5;
       details.push({ score: 0.5, reason: 'Team Needs Magic Damage', type: 'composition' });
    }

    if (hero.role.includes('Support') || hero.role.includes('Tank')) {
       score += 0.2;
       details.push({ score: 0.2, reason: 'Utility/CC Value', type: 'composition' });
    }

    // 3. Phase Awareness
    if (draft.isSimulation) {
       const pickCount = draft.allies.filter(Boolean).length + draft.enemies.filter(Boolean).length;
       if (pickCount < 3) {
          const counterCount = hero.counteredBy.length;
          if (counterCount < 5) {
             score += 0.4;
             details.push({ score: 0.4, reason: 'Safe Early Pick', type: 'phase' });
          }
       }
       if (pickCount >= 6) {
          if (hero.counters.some(cid => draft.enemies.includes(cid))) {
             score += 0.5;
             details.push({ score: 0.5, reason: 'Critical Counter Phase', type: 'phase' });
          }
       }
    }
  }

  // --- Meta & Power Picks ---
  if (hero.metaTier === 'S') {
    score += 0.6;
    details.push({ score: 0.6, reason: 'Meta Power Pick (S-Tier)', type: 'meta' });
  } else if (hero.metaTier === 'A') {
    score += 0.3;
    details.push({ score: 0.3, reason: 'Strong Meta Pick (A-Tier)', type: 'meta' });
  }

  // --- Dynamic Suggested Lane Logic ---
  let suggestedLane = hero.lane && hero.lane.length > 0 ? hero.lane[0] : undefined;

  // Use robust casing
  if (currentFilter !== 'All' && hero.lane?.some(l => normalize(l) === normalize(currentFilter))) {
    suggestedLane = hero.lane.find(l => normalize(l) === normalize(currentFilter));
  } else if (hero.lane && hero.lane.length > 0) {
    const filledLanesNormalized = new Set<string>();
    draft.allies.forEach((id, index) => {
      if (id !== null) {
        filledLanesNormalized.add(normalize(draft.allyLanes[index]));
      }
    });
    
    const openLane = hero.lane.find(l => !filledLanesNormalized.has(normalize(l)));
    if (openLane) {
      suggestedLane = openLane;
    } else {
      score -= 5.0;
      details.push({ score: -5.0, reason: 'Lane Already Filled', type: 'composition' });
    }
  }

  return {
    hero,
    totalScore: parseFloat(score.toFixed(2)),
    details,
    suggestedLane
  };
}

export function isHeroInLane(hero: Hero, lane: Lane): boolean {
  if (lane === 'All') return true;
  const normalize = (l: string) => l.toLowerCase().trim();
  
  // Strict matching if hero has official lane data
  if (hero.lane && hero.lane.length > 0) {
    return hero.lane.some(l => normalize(l) === normalize(lane));
  }

  // Fallback if no lane data exists
  const roles = hero.role.map(r => r.toLowerCase());
  switch (normalize(lane)) {
    case 'exp lane': return roles.includes('fighter') || roles.includes('tank');
    case 'gold lane': return roles.includes('marksman');
    case 'mid lane': return roles.includes('mage');
    case 'jungle': return roles.includes('assassin') || roles.includes('fighter');
    case 'roam': return roles.includes('support') || roles.includes('tank');
    default: return true;
  }
}
