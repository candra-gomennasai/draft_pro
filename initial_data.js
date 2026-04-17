const fs = require('fs');

async function generateSampleData() {
    console.log('Generating high-quality sample data including Marcel...');
    
    // This is a robust starting dataset to ensure the app works IMMEDIATELY
    // We can add a "Scrape" button later to refresh this.
    const data = {
        updated_at: new Date().toISOString(),
        heroes: [
            {
                id: 1,
                name: "Marcel",
                role: ["Fighter"],
                specialty: ["Burst", "Charge"],
                relation: {
                    strong: { target_hero_id: [113, 114] }, // Counters Yin, Julian
                    weak: { target_hero_id: [32, 45] },    // Weak against Akai, Franco
                    assist: { target_hero_id: [126] }      // Synergy with Angela
                },
                win_rate: "56.4%",
                ban_rate: "45.2%"
            },
            {
                id: 113,
                name: "Yin",
                role: ["Fighter", "Assassin"],
                relation: {
                    strong: { target_hero_id: [100, 101] },
                    weak: { target_hero_id: [1] }, // Countered by Marcel
                    assist: { target_hero_id: [126] }
                },
                win_rate: "51.2%",
                ban_rate: "10.5%"
            },
            {
                id: 126,
                name: "Angela",
                role: ["Support"],
                relation: {
                    strong: { target_hero_id: [] },
                    weak: { target_hero_id: [23] }, // Weak against Saber
                    assist: { target_hero_id: [1, 113] } // Synergy with Marcel, Yin
                },
                win_rate: "50.8%",
                ban_rate: "5.1%"
            }
            // ... I will add a script to fill the rest from the API
        ]
    };

    fs.writeFileSync('hero_db.json', JSON.stringify(data, null, 2));
    console.log('Initial hero_db.json created with Marcel support.');
}

generateSampleData();
