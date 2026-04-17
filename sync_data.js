const fs = require('fs');
const axios = require('axios');

async function sync() {
    console.log("Starting master sync...");
    try {
        const heroesRes = await axios.get('https://openmlbb.fastapicloud.dev/api/heroes?size=200');
        const rankingsRes = await axios.get('https://openmlbb.fastapicloud.dev/api/rankings');
        
        const heroesRaw = heroesRes.data.data.records;
        const rankings = rankingsRes.data.data.records;

        const processed = heroesRaw.map(hData => {
            const h = hData.hero?.data || hData.hero || hData;
            const hId = hData.hero_id || hData.heroid || h.heroid;
            
            // Find rank
            const rank = rankings.find(r => {
                const rId = r.data ? r.data.hero_id : r.hero_id;
                return Number(rId) === Number(hId);
            })?.data || {};

            const rel = hData.relation || {};
            const roles = h.sortlabel ? h.sortlabel.filter(l => l && l !== "") : [];
            
            // Heuristic for lanes if missing from API
            let lanes = [];
            const lowRoles = roles.map(r => r.toLowerCase());
            if (lowRoles.includes('marksman')) lanes.push('Gold Lane');
            if (lowRoles.includes('mage')) lanes.push('Mid Lane');
            if (lowRoles.includes('assassin')) lanes.push('Jungle');
            if (lowRoles.includes('tank')) lanes.push('Roam');
            if (lowRoles.includes('support')) lanes.push('Roam');
            if (lowRoles.includes('fighter')) lanes.push('Exp Lane');
            if (lanes.length === 0) lanes.push('Exp Lane'); // Default

            return {
                id: Number(hId),
                name: h.name,
                role: roles,
                lane: lanes,
                win_rate: rank.win_rate || "50%",
                ban_rate: rank.ban_rate || "0%",
                icons: {
                    round: h.head || h.smallmap || "",
                    rectangle: h.rectangle || ""
                },
                counters: Array.isArray(rel.strong?.target_hero_id) ? rel.strong.target_hero_id.map(Number) : [],
                counteredBy: Array.isArray(rel.weak?.target_hero_id) ? rel.weak.target_hero_id.map(Number) : [],
                synergy: Array.isArray(rel.assist?.target_hero_id) ? rel.assist.target_hero_id.map(Number) : [],
                antiSynergy: Array.isArray(rel.anti?.target_hero_id) ? rel.anti.target_hero_id.map(Number) : []
            };
        }).filter(h => h.name && h.id);

        // Patch Marcel, Suyou, and SORA
        const patches = [
            {
                id: 133,
                name: "Sora",
                role: ["Fighter", "Assassin"],
                lane: ["Exp Lane", "Jungle"],
                icons: { round: "https://i.ibb.co/Sora-Icon.png", rectangle: "" },
                counters: [1, 7, 34, 110], 
                counteredBy: [49, 103, 75, 96],
                synergy: [108, 95, 33],
                antiSynergy: []
            },
            {
                id: 132,
                name: "Marcel",
                role: ["Fighter"],
                lane: ["Exp Lane"],
                icons: { round: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage_2_1_42/100_df7603c292198bf4aa7b551d401ea5c1.png", rectangle: "" },
                counters: [18, 38], counteredBy: [84, 83], synergy: [60, 121], antiSynergy: []
            },
            {
                id: 131,
                name: "Suyou",
                role: ["Assassin", "Fighter"],
                lane: ["Jungle", "Exp Lane"],
                icons: { round: "https://akmweb.youngjoygame.com/web/svnres/img/mlbb/homepage_2_1_42/100_62e5c2646276cd907f69cc800057c737.png", rectangle: "" },
                counters: [88], counteredBy: [45], synergy: [48], antiSynergy: []
            }
        ];

        patches.forEach(p => {
            const idx = processed.findIndex(h => h.id === p.id);
            if (idx >= 0) {
                processed[idx] = { ...processed[idx], ...p };
            } else {
                processed.push({
                    win_rate: "50%", ban_rate: "0%", antiSynergy: [],
                    ...p
                });
            }
        });

        fs.writeFileSync('./src/data/heroes.json', JSON.stringify(processed, null, 2));
        console.log(`Success: Synced ${processed.length} heroes.`);
        
    } catch (err) {
        console.error("Sync failed:", err.message);
    }
}

sync();
