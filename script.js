let stats = { hunger: 100, energy: 100, happiness: 100, level: 1 };
let petEmoji = "✨";

function adopt(name, emoji, description) {
    petEmoji = emoji;
    document.getElementById('pet-name-display').innerText = name;
    document.getElementById('pet-visual').innerText = emoji;
    document.getElementById('game-text').innerText = description;
    
    // Hide the adoption screen
    document.getElementById('adoption-screen').style.display = 'none';
}

function updateDisplay() {
    document.getElementById('hunger').innerText = stats.hunger;
    document.getElementById('energy').innerText = stats.energy;
    document.getElementById('happiness').innerText = stats.happiness;
    document.getElementById('level').innerText = stats.level;
}

function interact(action) {
    const text = document.getElementById('game-text');
    if (action === 'feed') {
        stats.hunger = Math.min(100, stats.hunger + 15);
        text.innerText = "Yum! That was delicious! 🍓";
    } else if (action === 'play') {
        stats.happiness = Math.min(100, stats.happiness + 20);
        stats.energy = Math.max(0, stats.energy - 10);
        text.innerText = "Yay! Playing is my favorite! 🎾";
    } else if (action === 'sleep') {
        stats.energy = 100;
        text.innerText = "Zzz... having sweet dreams... 🌙";
    }
    updateDisplay();
}

// Low maintenance drain: every 10 seconds (slower for cozy vibes)
setInterval(() => {
    stats.hunger = Math.max(0, stats.hunger - 1);
    stats.happiness = Math.max(0, stats.happiness - 1);
    updateDisplay();
}, 10000);