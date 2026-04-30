let stats = { hunger: 100, energy: 100, happiness: 100, level: 1 };
let xp = 0;

function adopt(name, imageURL, description) {
    document.getElementById('pet-name-display').innerText = name;
    document.getElementById('pet-visual').style.backgroundImage = `url('${imageURL}')`;
    document.getElementById('game-text').innerText = description;
    document.getElementById('adoption-screen').style.display = 'none';
}

function changeRoom(imageURL) {
    document.getElementById('display-area').style.backgroundImage = `url('${imageURL}')`;
}

function updateDisplay() {
    document.getElementById('hunger').innerText = stats.hunger;
    document.getElementById('energy').innerText = stats.energy;
    document.getElementById('happiness').innerText = stats.happiness;
    document.getElementById('level').innerText = stats.level;
}

function interact(action) {
    const text = document.getElementById('game-text');
    const pet = document.getElementById('pet-visual');
    
    pet.classList.remove('animate-bounce', 'animate-wiggle');
    void pet.offsetWidth; // Reset animation

    if (action === 'feed') {
        stats.hunger = Math.min(100, stats.hunger + 15);
        text.innerText = "Yum! That was delicious! 🍓";
        pet.classList.add('animate-bounce');
        gainXP(20);
    } else if (action === 'play') {
        stats.happiness = Math.min(100, stats.happiness + 20);
        stats.energy = Math.max(0, stats.energy - 10);
        text.innerText = "Yay! Playing is my favorite! 🎾";
        pet.classList.add('animate-wiggle');
        gainXP(30);
    } else if (action === 'sleep') {
        stats.energy = 100;
        text.innerText = "Zzz... sweet dreams... 🌙";
        pet.style.transform = "scale(0.95)";
        setTimeout(() => pet.style.transform = "scale(1.0)", 1000);
    }
    updateDisplay();
}

function gainXP(amount) {
    xp += amount;
    const xpBar = document.getElementById('xp-bar');
    const text = document.getElementById('game-text');

    xpBar.style.width = xp + "%";

    if (xp >= 100) {
        stats.level += 1;
        xp = 0;
        xpBar.style.width = "0%";
        text.innerText = "⭐ LEVEL UP! Now Level " + stats.level + "! ⭐";
        
        if (stats.level >= 10) {
            xpBar.style.background = "linear-gradient(90deg, #ffd700, #ffcc33)";
            document.getElementById('pet-name-display').style.color = "#d4af37";
        }
    }
}

// Stats drain every 10 seconds
setInterval(() => {
    stats.hunger = Math.max(0, stats.hunger - 1);
    stats.happiness = Math.max(0, stats.happiness - 1);
    updateDisplay();
}, 10000);
