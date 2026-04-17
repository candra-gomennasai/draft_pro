const fs = require('fs');

const S_TIER = [
    'Julian', 'Hayabusa', 'Yi Sun-shin', 
    'Zhuxin', 'Harith', 'Pharsa', 'Yve',
    'Kimmy', 'Granger', 'Karrie', 'Wanwan', 'Claude',
    'Sora', 'Phoveus', 'Fredrinn', 'Arlott', 'Lapu-lapu', 'Freya', 'Leomord',
    'Angela', 'Diggie', 'Floryn', 'Lolita'
];

const A_TIER = [
    'Hanabi', 'Natan', 'Zeitan', 'Suyou', 'Marcel', 'Guinevere', 'Gloo', 'Edith', 'Joy', 'Fanny'
];

function tagMeta() {
    console.log("Tagging meta heroes...");
    const heroesPath = './src/data/heroes.json';
    const heroes = JSON.parse(fs.readFileSync(heroesPath, 'utf8'));

    const normalizedS = S_TIER.map(n => n.toLowerCase());
    const normalizedA = A_TIER.map(n => n.toLowerCase());

    const updated = heroes.map(h => {
        const name = h.name.toLowerCase();
        if (normalizedS.includes(name)) {
            return { ...h, metaTier: 'S' };
        } else if (normalizedA.includes(name)) {
            return { ...h, metaTier: 'A' };
        } else {
            const { metaTier, ...rest } = h; // Remove if exists
            return rest;
        }
    });

    fs.writeFileSync(heroesPath, JSON.stringify(updated, null, 2));
    console.log(`Success! Tagged ${S_TIER.length} S-Tier and ${A_TIER.length} A-Tier heroes.`);
}

tagMeta();
