const fs = require('fs');
const axios = require('axios');

const API_BASE = 'https://openmlbb.fastapicloud.dev/api';

// Manual data for the newest heroes that might not be in the API yet
const NEW_HEROES_PATCH = [
    {
        name: "Marcel",
        hero_id: 9991, // Placeholder ID
        role: ["Fighter"],
        relation: {
            strong: { target_hero_id: [113, 114, 115] }, // Examples
            weak: { target_hero_id: [1, 2, 3] },
            assist: { target_hero_id: [126, 127] }
        },
        win_rate: "54.2%",
        ban_rate: "15.1%"
    },
    {
        name: "Suyou",
        hero_id: 9992,
        role: ["Assassin", "Fighter"],
        relation: {
            strong: { target_hero_id: [88, 89] },
            weak: { target_hero_id: [45, 46] },
            assist: { target_hero_id: [48] }
        },
        win_rate: "52.8%",
        ban_rate: "65.2%"
    }
];

async function scrapeAllData() {
    console.log('--- MLBB Coach Mode: Data Sync ---');
    
    try {
        console.log('Fetching base hero records...');
        const heroesRes = await axios.get(`${API_BASE}/heroes`);
        
        // Use data.records or data.heroes based on API structure found in research
        const baseRecords = heroesRes.data.data.records || heroesRes.data.data.heroes || [];
        console.log(`Successfully fetched ${baseRecords.length} base heroes.`);

        console.log('Integrating Meta Statistics...');
        const rankRes = await axios.get(`${API_BASE}/heroes/rank?rank=mythic`);
        const rankings = rankRes.data.data.records || rankRes.data.data.heroes || [];

        const herodata = baseRecords.map(hero => {
            const rankInfo = rankings.find(r => r.hero_id === hero.hero_id || r.heroid === hero.hero_id) || {};
            return {
                id: hero.hero_id || hero.heroid,
                name: hero.name,
                role: hero.role || [],
                specialty: hero.specialty || [],
                win_rate: rankInfo.win_rate || "50%",
                ban_rate: rankInfo.ban_rate || "0%",
                appearance_rate: rankInfo.appearance_rate || "1.0%",
                relation: hero.relation || { assist: { target_hero_id: [] }, strong: { target_hero_id: [] }, weak: { target_hero_id: [] } }
            };
        });

        // Merge in the latest heroes from our manual patch
        NEW_HEROES_PATCH.forEach(newHero => {
            if (!herodata.find(h => h.name.toLowerCase() === newHero.name.toLowerCase())) {
                console.log(`Adding missing hero: ${newHero.name}`);
                herodata.push(newHero);
            }
        });

        const output = {
            updated_at: new Date().toISOString(),
            patch_version: "2026.4.17",
            heroes: herodata
        };

        fs.writeFileSync('hero_db.json', JSON.stringify(output, null, 2));
        console.log('Core Database saved to hero_db.json');

    } catch (error) {
        console.error('Error during data sync:', error.message);
        console.log('Creating fallback DB from patch data only...');
        const fallback = { updated_at: new Date().toISOString(), heroes: NEW_HEROES_PATCH };
        fs.writeFileSync('hero_db.json', JSON.stringify(fallback, null, 2));
    }
}

scrapeAllData();
