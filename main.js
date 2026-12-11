// ---------------------------------------------------------- play section variables ----------------------------------------------------------

let play = document.getElementById("play");
let playButton = document.getElementById("playButton");
let background = document.getElementById("backgroundImage");


// ---------------------------------------------------------- input section variables ---------------------------------------------------------

let input = document.getElementById("input");
let userName = document.getElementById("userName");
let petName = document.getElementById("petName");
let petType = document.getElementById("petType");
let savingsGoal = document.getElementById("savingsGoal");
let submitInputs = document.getElementById("submitInputs");
let difficulty = document.getElementById("difficulty");
let currentDifficulty = 'normal';
let DIFFICULTY_SETTINGS = {
    easy: {
        hungerRate: 1,
        energyRate: 0.5,
        happinessRate: 0.5,
        cleanlinessRate: 0.25,
        healthDamage: 2
    },
    normal: {
        hungerRate: 2,
        energyRate: 1,
        happinessRate: 1,
        cleanlinessRate: 0.5,
        healthDamage: 3
    },
    hard: {
        hungerRate: 3,
        energyRate: 1.5,
        happinessRate: 1.5,
        cleanlinessRate: 1,
        healthDamage: 4
    }
};

// --------------------------------------------------------- help section variables ---------------------------------------------------------

let help = document.getElementById("help");
let closeHelpBtn = document.getElementById("closeHelpBtn");
let helpFromPlayBtn = document.getElementById("helpFromPlayBtn");
let helpFromGameBtn = document.getElementById("helpFromGameBtn");

// ---------------------------------------------------------- game section variables ----------------------------------------------------------


let game = document.getElementById("game");
let navBar = document.getElementById('navBar');

let hungerStats = document.getElementById("hungerStats");
let hunger = 0;

let happinessStats = document.getElementById("happinessStats");
let happiness = 100;

let energyStats = document.getElementById("energyStats");
let energy = 100;

let cleanlinessStats = document.getElementById("cleanlinessStats");
let cleanliness = 100;

let healthStats = document.getElementById("healthStats");
let health = 100;

let ageStats = document.getElementById("ageStats");
let age = 0;

// Game state variables
let currentPetName = '';
let currentPetType = '';
let lastLoggedStage = "Baby";
let money = 10;

// banking system variables

let savingsBalance = 0;
let savingsInterestTotal = 0;
let stockPortfolio = []; // Array to hold pending stocks
let resolvedStocks = []; // Array to hold resolved stocks
let stockCounter = 0; // To generate unique IDs

// Stock definitions
const STOCK_TYPES = {
    blueChip: {
        name: 'Blue Chip',
        cost: 10,
        successRate: 0.75,
        profitOnSuccess: 15,
        lossOnFailure: 9,
        color: '#2196f3'
    },
    growth: {
        name: 'Growth Stock',
        cost: 30,
        successRate: 0.60,
        profitOnSuccess: 45,
        lossOnFailure: 18,
        color: '#ff9800'
    },
    penny: {
        name: 'Penny Stock',
        cost: 50,
        successRate: 0.50,
        profitOnSuccess: 100,
        lossOnFailure: 30,
        color: '#f44336'
    }
};

// medical events variables
let currentMedicalCondition = null;

const medicalEvents = {
    common_cold: {
        name: '🦠 Common Cold',
        emoji: '🤧',
        description: 'Your pet has a runny nose and sneezing fits.',
        healthDamage: 1,
        treatmentCost: 10,
        rarity: 'common'
    },
    flu: {
        name: '🦠 Flu',
        emoji: '🤒',
        description: 'Your pet has a fever and is feeling very sick.',
        healthDamage: 3,
        treatmentCost: 15,
        rarity: 'uncommon'
    },
    broken_leg: {
        name: '🦵 Broken Leg',
        emoji: '🩹',
        description: 'Your pet has a fracture and can barely walk.',
        healthDamage: 4,
        treatmentCost: 25,
        rarity: 'rare'
    },
    food_poisoning: {
        name: '🤢 Food Poisoning',
        emoji: '🤮',
        description: 'Your pet ate something bad and feels nauseous.',
        healthDamage: 2,
        treatmentCost: 12,
        rarity: 'uncommon'
    },
    infection: {
        name: '🩸 Infection',
        emoji: '🔴',
        description: 'Your pet has developed a serious infection.',
        healthDamage: 5,
        treatmentCost: 30,
        rarity: 'rare'
    },
    allergic_reaction: {
        name: '🔴 Allergic Reaction',
        emoji: '😵',
        description: 'Your pet is having an allergic reaction.',
        healthDamage: 2,
        treatmentCost: 18,
        rarity: 'uncommon'
    },
    sprain: {
        name: '🦶 Sprain',
        emoji: '⚠️',
        description: 'Your pet has sprained their joints.',
        healthDamage: 2,
        treatmentCost: 14,
        rarity: 'common'
    },
    parasites: {
        name: '🪳 Parasites',
        emoji: '🦠',
        description: 'Your pet has internal parasites.',
        healthDamage: 3,
        treatmentCost: 20,
        rarity: 'uncommon'
    }
};



let petMedicalStatus = {
    condition: null,
    turnsRemaining: 0,
    healthDamagePerTurn: 0
};


// --------------------------------------------- pet life stages ------------------------------------------

const petLifeStages = {
    baby: { min: 0, max: 49, label: 'Baby' },
    young: { min: 50, max: 99, label: 'Young' },
    adult: { min: 99, max: 1000, label: 'Adult' }
};
let userNameDisplay = document.getElementById('userNameDisplay');
let petNameDisplay = document.getElementById('petNameDisplay');
let petNameDisplayNav = document.getElementById('petNameDisplay2');
let playerMoney = document.getElementById('playerMoney');
let moneySaved = document.getElementById('moneySaved');
let goal = document.getElementById('goal');
let logArea = document.getElementById('logArea');
let feedBtn = document.getElementById('feedBtn');
let playBtn = document.getElementById('playBtn');
let restBtn = document.getElementById('restBtn');
let cleanBtn = document.getElementById('cleanBtn');
let vetBtn = document.getElementById('vetBtn');
let dishesBtn = document.getElementById('dishesBtn');
let cleanRoomBtn = document.getElementById('cleanRoomBtn');
let takeTrashBtn = document.getElementById('takeTrashBtn');
let laundryBtn = document.getElementById('laundryBtn');


// ---------------------------------------------------------- input section variables ---------------------------------------------------------

// Chore cooldown flags
let dishesCooldown = false;
let cleanRoomCooldown = false;
let takeTrashCooldown = false;
let laundryCooldown = false;

window.expenses = {
    food: 0,
    healthcare: 0,
    hygiene: 0,
    entertainment: 0,
    earned: 0

};
window.gameStats = {
    choresCompleted: 0,
    spendingActions: 0,
    sessionStartTime: Date.now()
};

// life stage based in days
const PET_LIFE_STAGES = [
    {
        min: 0,
        max: 10,
        label: 'Baby'
    },
    {
        min: 11,
        max: 20,
        label: 'Young'
    },
    {
        min: 21,
        max: 100000000,
        label: 'Adult'
    }
];



// ====================================== DIGITAL CLOCK SYSTEM ================================
const TIME_THEMES = [
    {
        start: 0,
        end: 4,
        theme: 'midnight',
        label: 'Midnight 🌑' 
    },
    {
        start: 5,
        end: 6,
        theme: 'dawn',
        label: 'Dawn 🌅'
    },
    {
        start: 7,
        end: 11,
        theme: 'morning',
        label: 'Morning ☀️'
    },
    {
        start: 12,
        end: 16,
        theme: 'afternoon',
        label: 'Afternoon 🌤'
    },
    {
        start: 17,
        end: 18,
        theme: 'evening',
        label: 'Evening 🌇'
    },
    {
        start: 19,
        end: 20,
        theme: 'sunset',
        label: 'Sunset 🌆'
    },

    {
        start: 21,
        end: 23,
        theme: 'night',
        label: 'Night 🌙'
    }
];
const ALL_THEMES = TIME_THEMES.map(t => t.theme);

function updateTimeBar() {
    const now = new Date();
    const hour = now.getHours();
    const themeData = TIME_THEMES.find(t => hour >= t.start && hour <= t.end) || TIME_THEMES[0];

    const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    const dtEl = document.getElementById('gameDateTime');
    const labelEl = document.getElementById('timeOfDayLabel');
    if (dtEl)    dtEl.textContent = `${dateStr} 📅 • ${timeStr} 🕐`;
    if (labelEl) labelEl.textContent = themeData.label;

    ALL_THEMES.forEach(t => document.body.classList.remove(`theme-${t}`));
    document.body.classList.add(`theme-${themeData.theme}`);
}

function startTimeSystem() {
    const bar = document.getElementById('timeBar');
    if (bar) bar.classList.remove('hide');
    updateTimeBar();
    if (window.timeInterval) clearInterval(window.timeInterval);
    window.timeInterval = setInterval(updateTimeBar, 30000);
}

function stopTimeSystem() {
    const bar = document.getElementById('timeBar');
    if (bar) bar.classList.add('hide');
    if (window.timeInterval) { clearInterval(window.timeInterval); window.timeInterval = null; }
    ALL_THEMES.forEach(t => document.body.classList.remove(`theme-${t}`));
}

// ── PAGE NAVIGATION ────────────────────────────────────────
const ALL_PAGES = ['play', 'input', 'myPet', 'wallet', 'report', 'help'];

function showPage(pageID) {
    ALL_PAGES.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === pageID) {
            el.classList.remove('hide');
            el.classList.add('show');
        } else {
            el.classList.remove('show');
            el.classList.add('hide');
        }
    });
}

function navigateTo(dest) {
    showPage(dest);
    try {
        if (currentPetName || petName.value) {
            if (dest === 'myPet')  {
                updateStats();
                updatePetReaction();
            }
            if (dest === 'wallet') {
                updateBankingDisplay();
            }
            if (dest === 'report') {
                updateBudgetReport();
            }
        }
    } catch(e) { console.warn('navigateTo update error:', e); }
}

window.navigateTo = navigateTo;

// =================== log a message to the activity log =======================
function log(msg) {
    const p = document.createElement('p');
    p.textContent = msg;
    logArea.appendChild(p);
    logArea.scrollTop = logArea.scrollHeight;
}

//======================= PET FUNCTIONS ===================================
function getLifeStage() {
    return PET_LIFE_STAGES.find(s => age >= s.min && age <= s.max) || PET_LIFE_STAGES[2];
}

function checkLifeStageMilestone() {
    const stage = getLifeStage().label;
    if (stage !== lastLoggedStage) {
        lastLoggedStage = stage;
        log(`🎉 Your pet is now ${stage}!`);
    }
}

function getPetEmotion() {
    if (health <= 30) return { emotion: 'sick', emoji: '🤒', status: 'Your pet is very sick!' };
    if (hunger >= 80) return { emotion: 'hungry', emoji: '😫', status: 'Your pet is starving!' };
    if (energy <= 20) return { emotion: 'tired', emoji: '😴', status: 'Your pet is exhausted.' };
    if (happiness <= 40 || health <= 40) return { emotion: 'sad',      emoji: '😢', status: 'Your pet is sad.' };
    if (energy >= 85 && happiness >= 75) return { emotion: 'energetic',emoji: '🤩', status: 'Your pet is full of energy!'};
    if (happiness >= 80 && energy >= 70 && hunger <= 30) return { emotion: 'happy', emoji: '😊', status: 'Your pet is very happy!'};
    return { emotion: 'neutral',  emoji: '🙂', status: 'Your pet is okay.'            };
}

function getPetImagePath() {
    const stage = getLifeStage().label.toLowerCase();
    const type = (petType.value || currentPetType || 'Dog').toLowerCase();
    const emotion = getPetEmotion().emotion;
    return `images/${type}_${stage}_${emotion}.png`;
}

function updatePetReaction() {
    const reactionDiv = document.getElementById('petReaction');
    if (!reactionDiv) return;
    const imgEl = document.getElementById('petEmoji');
    const emotionEl = document.getElementById('emotionEmoji');
    const typeEl = document.getElementById('petTypeDisplay');
    const nameEl = document.getElementById('petNameDisplay');
    const statusEl = document.getElementById('petStatus');
    const reaction = getPetEmotion();

    if (imgEl) { imgEl.src = getPetImagePath(); imgEl.alt = `${currentPetType} ${getLifeStage().label}`; }
    if (emotionEl) emotionEl.textContent = reaction.emoji;
    if (nameEl) nameEl.textContent = petName.value || currentPetName;
    if (typeEl) typeEl.textContent = (petType.value || currentPetType) + ' (' + getLifeStage().label + ')';
    if (statusEl) statusEl.textContent = reaction.status;
    reactionDiv.className = reaction.emotion;
}

// ── STATS DISPLAY ──────────────────────────────────────────
function setEl(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }

function updateStats() {
    setEl('hungerStats', Math.ceil(hunger)+ '%');
    setEl('happinessStats', Math.floor(happiness) + '%');
    setEl('energyStats', Math.floor(energy) + '%');
    setEl('cleanlinessStats', Math.floor(cleanliness) + '%');
    setEl('healthStats', Math.floor(health) + '%');
    setEl('ageStats', Math.floor(age) + ' days');

    if (playerMoney) playerMoney.textContent = '$' + money;

    const goalVal = parseInt(savingsGoal.value);
    if (!isNaN(goalVal) && goalVal > 0) {
        const pct = Math.floor((money / goalVal) * 100);
        if (moneySaved) moneySaved.textContent = 'Money saved: $' + money;
        if (goal) goal.textContent = `Goal: $${goalVal} (${pct}%)`;
    }

    updatePetReaction();
    displayMedicalCondition();

    // only update banking display when wallet is visible
    const walletPage = document.getElementById('wallet');
    if (walletPage && walletPage.classList.contains('show')) updateBankingDisplay();

    if (checkGameOver()) return;
    saveGame();
    checkLifeStageMilestone();
}

// ── PASSIVE DECAY ──────────────────────────────────────────
function applyPassiveDecay() {
    const d = DIFFICULTY_SETTINGS[currentDifficulty] || DIFFICULTY_SETTINGS.normal;
    // keep floats — fractional rates must accumulate correctly across ticks
    // round only happens at display time in updateStats()
    hunger = Math.min(100, hunger + d.hungerRate);
    energy = Math.max(0, energy - d.energyRate);
    happiness  = Math.max(0,happiness  - d.happinessRate);
    cleanliness= Math.max(0,cleanliness- d.cleanlinessRate);
    age += 1;

    if (hunger >= 85 || energy <= 15 || happiness <= 20 || cleanliness <= 20)
        health = Math.max(0, health - d.healthDamage);

    infectPet();
    if (petMedicalStatus.condition !== null)
        health = Math.max(0, health - petMedicalStatus.healthDamagePerTurn);

    applySavingsInterest();
    resolveStocks();
    updateStats();
}

// ── MEDICAL SYSTEM ─────────────────────────────────────────
function getRandomMedicalEvent() {
    const weights = { common: 5, uncommon: 3, rare: 1 };
    const pool = [];
    Object.values(medicalEvents).forEach(e => {
        for (let i = 0; i < (weights[e.rarity] || 1); i++) pool.push(e);
    });
    return pool[Math.floor(Math.random() * pool.length)];
}

function infectPet() {
    if (petMedicalStatus.condition !== null || Math.random() * 100 > 2) return;
    const ev = getRandomMedicalEvent();
    petMedicalStatus = { condition: ev, turnsRemaining: ev.duration || 10, healthDamagePerTurn: ev.healthDamage };
    log(`⚠️ OH NO! Your pet has contracted ${ev.name.split(' ').slice(1).join(' ')}!`);
    displayMedicalCondition();
    updateVetButtonText();
}

function displayMedicalCondition() {
    const alertEl = document.getElementById('medicalAlert');
    const condEl = document.getElementById('medicalCondition');
    const descEl = document.getElementById('medicalDescription');
    if (!alertEl) return;

    if (petMedicalStatus.condition) {
        const cond = petMedicalStatus.condition;
        condEl.textContent = cond.name;
        descEl.textContent = `${cond.description} (Treatment: $${cond.treatmentCost})`;
        alertEl.classList.remove('infected','injured','poisoned','fractured','allergic');
        const n = cond.name;
        if      (n.includes('Infection')) alertEl.classList.add('infected');
        else if (n.includes('Leg') || n.includes('Sprain')) alertEl.classList.add('injured');
        else if (n.includes('Poisoning')) alertEl.classList.add('poisoned');
        else if (n.includes('Fracture')) alertEl.classList.add('fractured');
        else if (n.includes('Allergic')) alertEl.classList.add('allergic');
        alertEl.classList.remove('hide');
    } else {
        alertEl.classList.add('hide');
    }
    updateVetButtonText();
}

function updateVetButtonText() {
    if (petMedicalStatus.condition) {
        const cost = petMedicalStatus.condition.treatmentCost;
        const name = petMedicalStatus.condition.name.split(' ').slice(1).join(' ');
        vetBtn.textContent = `Treat ${name} ($${cost})`;
        vetBtn.style.backgroundColor = '#d32f2f';
        vetBtn.style.color = 'white';
    } else {
        vetBtn.textContent = 'Vet Visit ($20)';
        vetBtn.style.backgroundColor = '';
        vetBtn.style.color = '';
    }
}

function treatMedicalCondition() {
    if (!petMedicalStatus.condition) { log('Your pet is not sick.'); return false; }
    const cost = petMedicalStatus.condition.treatmentCost;
    if (money < cost) { log(`🏥 Not enough money! Treatment costs $${cost}, you have $${money}.`); return false; }
    money -= cost;
    window.expenses.healthcare += cost;
    health = Math.min(100, health + 40);
    petMedicalStatus = { condition: null, turnsRemaining: 0, healthDamagePerTurn: 0 };
    log(`💉 Your pet was treated and is now healthy! Cost: $${cost}`);
    displayMedicalCondition();
    updateVetButtonText();
    updateStats();
    return true;
}

// ======================================= GAME OVER =========================================
function checkGameOver() {
    if (health <= 0 || hunger >= 100) {
        const reason = health <= 0 ? 'has passed away' : 'has starved';
        setTimeout(() => {
            alert(`💀 Oh no! ${currentPetName || 'Your pet'} ${reason}...\n\nTry again and manage resources better!`);
            resetGame(true);
        }, 100);
        return true;
    }
    return false;
}

// ============================================ BANKING SYSTEM ============================================
function buyStock(type) {
    const s = STOCK_TYPES[type];
    if (money < s.cost) { log(`💰 Not enough money! ${s.name} costs $${s.cost}, you have $${money}.`); return; }
    money -= s.cost;
    stockPortfolio.push({
        id: stockCounter++, type, name: s.name, cost: s.cost,
        timeRemaining: 60, successRate: s.successRate,
        profitOnSuccess: s.profitOnSuccess, lossOnFailure: s.lossOnFailure,
        startTime: Date.now()
    });
    log(`📈 Bought ${s.name} for $${s.cost}. Resolves in 60 seconds...`);
    updateStats();
    updateStocksDisplay();
}

function resolveStocks() {
    const now = Date.now();
    const pending = [];
    stockPortfolio.forEach(stock => {
        const elapsed = Math.floor((now - stock.startTime) / 1000);
        stock.timeRemaining = Math.max(0, 60 - elapsed);
        if (elapsed >= 60) {
            const win = Math.random() < stock.successRate;
            if (win) {
                money += stock.profitOnSuccess;
                happiness = Math.min(100, happiness + 5);
                log(`✅ ${stock.name} succeeded! +$${stock.profitOnSuccess}`);
                resolvedStocks.push({ name: stock.name, result: 'success', profit: stock.profitOnSuccess, loss: 0 });
            } else {
                money = Math.max(0, money - stock.lossOnFailure);
                happiness = Math.max(0, happiness - 10);
                log(`❌ ${stock.name} failed! -$${stock.lossOnFailure}`);
                resolvedStocks.push({ name: stock.name, result: 'failed', profit: 0, loss: stock.lossOnFailure });
            }
        } else { pending.push(stock); }
    });
    stockPortfolio = pending;
}

function updateStocksDisplay() {
    const pendingList = document.getElementById('pendingList');
    const resolvedList = document.getElementById('resolvedList');
    const portVal = document.getElementById('portfolioValue');
    if (!pendingList || !resolvedList) return;

    pendingList.innerHTML = stockPortfolio.length === 0
        ? '<p class="empty-stocks-msg">No pending stocks</p>'
        : stockPortfolio.map(s =>
            `<div class="stockCard pending"><span style="font-weight: 650;">${s.name}</span><br>Cost: $${s.cost}<br><span class="stockTimer">⏱ ${Math.max(0, s.timeRemaining)}s</span></div>`
          ).join('');

    resolvedList.innerHTML = resolvedStocks.length === 0
        ? '<p class="empty-stocks-msg">No resolved stocks yet</p>'
        : resolvedStocks.slice(-10).map(s =>
            `<div class="stockCard ${s.result}"><span style="font-weight: 650;">${s.name}</span><br>${s.result === 'success' ? `+$${s.profit} ✓` : `-$${s.loss} ✗`}</div>`
          ).join('');

    if (portVal) portVal.textContent = `Pending: $${stockPortfolio.reduce((sum, s) => sum + s.cost, 0)}`;
}

function depositSavings() {
    const amt = parseFloat(prompt(`Deposit amount (Wallet: $${money}):`));
    if (isNaN(amt) || amt <= 0) { log('Invalid deposit amount.'); return; }
    if (amt > money) { log(`Not enough money! You have $${money}.`); return; }
    money -= amt; savingsBalance += amt;
    log(`💾 Deposited $${amt}. Savings: $${savingsBalance.toFixed(2)}`);
    updateStats();
}

function withdrawSavings() {
    const amt = parseFloat(prompt(`Withdraw amount (Savings: $${savingsBalance.toFixed(2)}):`));
    if (isNaN(amt) || amt <= 0) { log('Invalid withdrawal amount.'); return; }
    if (amt > savingsBalance) { log(`Not enough savings! You have $${savingsBalance.toFixed(2)}.`); return; }
    savingsBalance -= amt; money += amt;
    log(`🏦 Withdrew $${amt}. Savings: $${savingsBalance.toFixed(2)}`);
    updateStats();
}

function applySavingsInterest() {
    const interest = savingsBalance * 0.005;
    savingsBalance += interest;
    savingsInterestTotal += interest;
}

function updateBankingDisplay() {
    setEl('walletBigBalance', `$${money}`);
    setEl('savingsBigBalance', `$${savingsBalance.toFixed(2)}`);
    setEl('savingsInterest', `Interest earned: $${savingsInterestTotal.toFixed(2)}`);
    setEl('portfolioValue', `Pending: $${stockPortfolio.reduce((s, st) => s + st.cost, 0)}`);
    setEl('headerWallet', `💰 Wallet: $${money}`);
    setEl('headerSavings', `🏦 Savings: $${savingsBalance.toFixed(2)}`);
    setEl('headerInterest',`📈 Interest: $${savingsInterestTotal.toFixed(2)}`);
    setEl('headerStocks', `📊 Stocks: $${stockPortfolio.reduce((s, st) => s + st.cost, 0)} (${stockPortfolio.length} pending)`);
    setEl('balanceTotalSpent', `$${window.expenses.food + window.expenses.healthcare + window.expenses.hygiene + window.expenses.entertainment}`);
    setEl('balanceTotalEarned', `$${window.expenses.earned || 0}`);

    const goalVal = parseInt(savingsGoal.value);
    if (!isNaN(goalVal) && goalVal > 0) {
        const pct = Math.floor((money / goalVal) * 100);
        if (goal) goal.textContent = `Goal: $${goalVal} (${pct}%)`;
    }
    // Savings goal progress bar
    const goalProgressVal = parseInt(savingsGoal.value) || 0;
    const goalPct = goalProgressVal > 0 ? Math.floor((money / goalProgressVal) * 100) : 0;
    const clampedPct = Math.min(goalPct, 100); // bar never exceeds 100%, but the label shows the real percentage like 120%
    const goalLabel = goalProgressVal > 0 ? goalPct + '%' : '—';

    const walletBar = document.getElementById('goalProgressBar');
    const walletPct = document.getElementById('goalProgressPct');
    const reportBar = document.getElementById('reportGoalProgressBar');
    const reportPct = document.getElementById('reportGoalProgressPct');

    if (walletBar) walletBar.style.width = clampedPct + '%';
    if (walletPct) walletPct.textContent = goalLabel;
    if (reportBar) reportBar.style.width = clampedPct + '%';
    if (reportPct) reportPct.textContent = goalLabel;

    updateStocksDisplay();
}

// ========================================== BUDGET REPORT ==================================
function updateBudgetReport(filter = 'all') {
    const cats = {
        food: window.expenses.food,
        healthcare: window.expenses.healthcare,
        hygiene: window.expenses.hygiene,
        entertainment: window.expenses.entertainment
    };
    const totalSpent   = Object.values(cats).reduce((a, b) => a + b, 0);
    const filteredSpent= filter === 'all' ? totalSpent : (cats[filter] || 0);
    const ms = Date.now() - (window.gameStats.sessionStartTime || Date.now());
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);

    setEl('totalSpent', `$${filteredSpent}`);
    setEl('earnedAmount', window.expenses.earned);
    setEl('reportTimePlayed', min > 0 ? `${min}m ${sec}s` : `${sec}s`);
    setEl('reportChores', window.gameStats.choresCompleted);
    setEl('reportSpendingActions', window.gameStats.spendingActions);

    ['food','healthcare','hygiene','entertainment'].forEach(cat => {
        const row = document.getElementById(`${cat}Row`);
        if (row) row.style.display = (filter === 'all' || filter === cat) ? 'block' : 'none';
        const pct = totalSpent > 0 ? Math.round((cats[cat] / totalSpent) * 100) : 0;
        setEl(`${cat}Amount`,  `$${cats[cat]}`);
        setEl(`${cat}Percent`, pct);
        const bar = document.getElementById(`${cat}Bar`);
        if (bar) bar.style.width = `${pct}%`;
    });

    document.querySelectorAll('.reportFilterBtn').forEach(btn =>
        btn.classList.toggle('active', btn.getAttribute('data-filter') === filter)
    );
}

window.updateBudgetReport = updateBudgetReport;

// ── PERSISTENCE ────────────────────────────────────────────
function saveGame() {
    if (!currentPetName && !petName.value) return;
    try {
        localStorage.setItem('petGameState', JSON.stringify({
            userName: userName.value,
            petName: petName.value || currentPetName,
            petType: petType.value || currentPetType, 
            savingsGoal: savingsGoal.value,
            difficulty: currentDifficulty, money, hunger, happiness, energy,
            cleanliness, health, age, lastLoggedStage,
            expenses: window.expenses, gameStats: window.gameStats,
            petMedicalStatus, savingsBalance, savingsInterestTotal,
            stockPortfolio, resolvedStocks, stockCounter
        }));
    } catch(e) { console.warn('Could not save:', e); }
}

function loadGame() {
    try {
        const raw = localStorage.getItem('petGameState');
        return raw ? JSON.parse(raw) : null;
    } catch(e) { return null; }
}

function applyLoadedState(s) {
    userName.value = s.userName || '';
    petName.value = s.petName || '';
    petType.value = s.petType || '';
    savingsGoal.value = s.savingsGoal || '';
    difficulty.value  = s.difficulty || 'normal';

    currentPetName = s.petName || '';
    currentPetType = s.petType || '';
    currentDifficulty = s.difficulty || 'normal';
    if (petNameDisplayNav) petNameDisplayNav.textContent = currentPetName;

    money = typeof s.money === 'number' ? s.money : 10;
    hunger = typeof s.hunger  === 'number' ? s.hunger : 0;
    happiness = typeof s.happiness === 'number' ? s.happiness : 100;
    energy = typeof s.energy === 'number' ? s.energy : 100;
    cleanliness = typeof s.cleanliness === 'number' ? s.cleanliness : 100;
    health = typeof s.health === 'number' ? s.health : 100;
    age = typeof s.age === 'number' ? s.age : 0;
    lastLoggedStage = typeof s.lastLoggedStage === 'string'  ? s.lastLoggedStage : 'Baby';
    savingsBalance = typeof s.savingsBalance === 'number'  ? s.savingsBalance : 0;
    savingsInterestTotal = typeof s.savingsInterestTotal === 'number' ? s.savingsInterestTotal : 0;
    stockPortfolio = Array.isArray(s.stockPortfolio)  ? s.stockPortfolio  : [];
    resolvedStocks = Array.isArray(s.resolvedStocks)  ? s.resolvedStocks  : [];
    stockCounter = typeof s.stockCounter === 'number' ? s.stockCounter : 0;

    if (s.expenses)   Object.assign(window.expenses,  s.expenses);
    if (s.gameStats)  Object.assign(window.gameStats, s.gameStats);
    if (s.petMedicalStatus) petMedicalStatus = s.petMedicalStatus;
}

function resetGame(skipConfirm = false) {
    if (!skipConfirm && !confirm('Reset game and delete all saved progress?')) return;

    try { localStorage.removeItem('petGameState'); } catch(_) {}

    money = 10; hunger = 0; happiness = 100; energy = 100;
    cleanliness = 100; health = 100; age = 0; lastLoggedStage = 'Baby';
    dishesCooldown = cleanRoomCooldown = takeTrashCooldown = laundryCooldown = false;
    currentPetName = ''; currentPetType = '';
    if (petNameDisplayNav) petNameDisplayNav.textContent = '';

    window.expenses = { food: 0, healthcare: 0, hygiene: 0, entertainment: 0, earned: 0 };
    window.gameStats = { choresCompleted: 0, spendingActions: 0, sessionStartTime: Date.now() };
    petMedicalStatus = { condition: null, turnsRemaining: 0, healthDamagePerTurn: 0 };
    savingsBalance = 0; savingsInterestTotal = 0;
    stockPortfolio = []; resolvedStocks = []; stockCounter = 0;

    [userName, petName, savingsGoal].forEach(el => el.value = '');
    petType.value = ''; difficulty.value = '';

    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    if (logArea) logArea.innerHTML = '';
    dishesBtn.textContent = 'Do Dishes (+$5)';
    cleanRoomBtn.textContent = 'Clean Room (+$7)';
    takeTrashBtn.textContent = 'Take out Trash (+$5)';
    laundryBtn.textContent = 'Laundry (+$9)';
    updateVetButtonText();

    const petReactionDiv = document.getElementById('petReaction');
    if (petReactionDiv) {
        petReactionDiv.className = '';
        const img = document.getElementById('petEmoji');
        if (img) { img.src = ''; img.alt = ''; }
        setEl('emotionEmoji', '🙂');
        setEl('petTypeDisplay', '');
        setEl('petNameDisplay', '');
        setEl('petStatus', 'Your pet is okay.');
    }

    navBar.classList.add('hide');
    const bh = document.getElementById('bankingHeader');
    if (bh) bh.classList.add('hide');
    stopTimeSystem();
    if (window.gameDecayInterval) { clearInterval(window.gameDecayInterval); window.gameDecayInterval = null; }
    // Hide chatbot on reset
    const chatbotBubble = document.getElementById('chatbotBubble');
    if (chatbotBubble) chatbotBubble.classList.add('hide');
    const chatbotWindow = document.getElementById('chatbotWindow');
    if (chatbotWindow) chatbotWindow.classList.remove('open');
    showPage('play');
}

// ── INPUT VALIDATION ───────────────────────────────────────
function showError(input, errId, msg) {
    input.classList.add('error');
    setEl(errId, msg);
}
function clearError(input, errId) {
    input.classList.remove('error');
    setEl(errId, '');
}

function validateInputs() {
    let valid = true;
    clearError(userName, 'userNameError');
    clearError(petName, 'petNameError');
    clearError(petType, 'petTypeError');
    clearError(savingsGoal, 'savingsGoalError');
    clearError(difficulty, 'difficultyError');

    const uName = userName.value.trim();
    if (!uName) { showError(userName, 'userNameError', 'Name is required');
        valid = false;
    }
    else if (uName.length > 24) {
        showError(userName, 'userNameError', 'Name must be 24 characters or less');
        valid = false;
    }

    const pName = petName.value.trim();
    if (!pName) {
        showError(petName, 'petNameError', 'Pet name is required');
        valid = false;
    }
    else if (pName.length > 24) {
        showError(petName, 'petNameError', 'Pet name must be 24 characters or less');
        valid = false;
    }

    if (!petType.value) {
        showError(petType, 'petTypeError', 'Please select pet type');
        valid = false;
    }

    const gVal = parseFloat(savingsGoal.value);
    if (!savingsGoal.value || isNaN(gVal)) { showError(savingsGoal, 'savingsGoalError', 'Savings goal must be a number'); valid = false; }
    else if (gVal < 1) {
        showError(savingsGoal, 'savingsGoalError', 'Goal must be at least $1');
        valid = false;
    }
    else if (gVal > 500) {
        showError(savingsGoal, 'savingsGoalError', 'Goal must be $500 or less');
        valid = false;
    }

    if (!difficulty.value) {
        showError(difficulty, 'difficultyError', 'Please select a difficulty');
        valid = false;
    }

    return valid;
}

// ── CHORE BUTTON FACTORY ───────────────────────────────────
function setupChoreBtn(btn, getCd, setCd, reward, label, cooldownSecs) {
    btn.onclick = function() {
        if (getCd()) { log(`You already did ${label}. Try again soon!`); return; }
        money += reward;
        window.expenses.earned = (window.expenses.earned || 0) + reward;
        window.gameStats.choresCompleted++;
        happiness = Math.min(100, happiness + 3);
        log(`You did ${label}! +$${reward}`);
        setCd(true);
        let time = cooldownSecs;
        btn.textContent = `${label} (${time}s)`;
        const timer = setInterval(() => {
            time--;
            btn.textContent = `${label} (${time}s)`;
            if (time <= 0) { clearInterval(timer); setCd(false); btn.textContent = `${label} (+$${reward})`; }
        }, 1000);
        updateStats();
    };
}

// ── PLAY SCREEN FADE-IN ────────────────────────────────────
function delayPlayScreen() {
    background.style.display = 'block';
    playButton.style.display = 'block';
    setTimeout(() => { background.style.opacity = '1'; playButton.style.opacity = '1'; }, 150);
    navBar.classList.add('hide');
}

// ── START GAME (shared logic) ──────────────────────────────
function startGame() {
    navBar.classList.remove('hide');
    showPage('myPet');
    try {
        userNameDisplay.textContent = 'Hello, ' + userName.value;
        petNameDisplayNav.textContent = currentPetName;
        if (playerMoney) playerMoney.textContent = '$' + money;
        updatePetReaction();
        updateStats();
        saveGame();
    } catch(e) { console.warn('startGame display error:', e); }
    startTimeSystem();
    if (window.gameDecayInterval) clearInterval(window.gameDecayInterval);
    window.gameDecayInterval = setInterval(applyPassiveDecay, 5000);
    // Show chatbot bubble once game starts
    const chatbotBubble = document.getElementById('chatbotBubble');
    if (chatbotBubble) chatbotBubble.classList.remove('hide');
}

// ── DOM READY ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {

    setTimeout(delayPlayScreen, 1000);

    // PLAY button
    playButton.onclick = function() {
        const saved = loadGame();
        if (saved) {
            if (confirm('Found a saved game! Continue where you left off?')) {
                applyLoadedState(saved);
                startGame();
            } else {
                [userName, petName, savingsGoal].forEach(el => el.value = '');
                petType.value = ''; difficulty.value = '';
                showPage('input');
            }
        } else {
            showPage('input');
        }
    };

    // SUBMIT button
    submitInputs.onclick = function() {
        if (!validateInputs()) return;
        currentPetName = petName.value;
        currentPetType = petType.value;
        currentDifficulty = difficulty.value || 'normal';
        startGame();
    };

    // ── SPEND BUTTONS ──
    feedBtn.onclick = function() {
        if (money >= 5) {
            money -= 5;
            hunger = Math.max(0, hunger - 20);
            happiness = Math.min(100, happiness + 5);
            window.expenses.food += 5;
            window.gameStats.spendingActions++;
            log('You fed your pet. -$5');
        } else log('Not enough money to feed your pet.');
        updateStats();
    };

    playBtn.onclick = function() {
        if (money >= 2) {
            money -= 2; 
            happiness = Math.min(100, happiness + 15); 
            energy = Math.min(100, energy + 10); 
            window.expenses.entertainment += 2; 
            window.gameStats.spendingActions++; 
            log('You played with your pet. -$2'); 
        } else log('Not enough money to play.');
        updateStats();
    };

    restBtn.onclick = function() {
        energy = Math.min(100, energy + 20);
        happiness = Math.max(0, happiness - 5);
        log('Your pet took a rest.');
        updateStats();
    };

    cleanBtn.onclick = function() {
        if (money >= 2) { 
            money -= 2;
            cleanliness = Math.min(100, cleanliness + 5);
            health = Math.min(100, health + 3);
            window.expenses.hygiene += 2;
            window.gameStats.spendingActions++; 
            log('You cleaned your pet. -$2');
        } else log('Not enough money to clean your pet.');
        updateStats();
    };

    vetBtn.onclick = function() {
        if (petMedicalStatus.condition) {
            treatMedicalCondition();
        } else if (money >= 20) {
            money -= 20; health = Math.min(100, health + 40); cleanliness = Math.min(100, cleanliness + 10);
            window.expenses.healthcare += 20; window.gameStats.spendingActions++;
            log('You visited the vet. -$20');
            updateStats();
        } else {
            log('Not enough money for a vet visit.');
        }
    };

    // ── CHORE BUTTONS ──
    setupChoreBtn(dishesBtn, () => dishesCooldown, v => dishesCooldown    = v, 5, 'Do Dishes', 30);
    setupChoreBtn(cleanRoomBtn, () => cleanRoomCooldown, v => cleanRoomCooldown = v, 7, 'Clean Room', 30);
    setupChoreBtn(takeTrashBtn, () => takeTrashCooldown, v => takeTrashCooldown = v, 5, 'Take out Trash', 30);
    setupChoreBtn(laundryBtn, () => laundryCooldown, v => laundryCooldown   = v, 9, 'Laundry', 30);

    // ── WALLET BUTTONS ──
    document.getElementById('buyBlueChipBtn').onclick = () => buyStock('blueChip');
    document.getElementById('buyGrowthBtn').onclick = () => buyStock('growth');
    document.getElementById('buyPennyBtn').onclick = () => buyStock('penny');
    document.getElementById('depositBtn').onclick = depositSavings;
    document.getElementById('withdrawBtn').onclick = withdrawSavings;

    // ── NAV / UTIL BUTTONS ──
    document.getElementById('resetBtn').onclick      = () => resetGame();
    document.getElementById('backToGameBtn').onclick = () => navigateTo('myPet');

    // ── FAQ ACCORDION ──
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            const isOpen = answer.style.display === 'block';
            document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
            document.querySelectorAll('.faq-question').forEach(q2 => q2.classList.remove('active'));
            if (!isOpen) { answer.style.display = 'block'; q.classList.add('active'); }
        });
    });
});

// ── GAME STATE ACCESSOR (used by chatbot.js) ──────────────
window.getGameState = function() {
    return {
        petName: petName.value || currentPetName,
        petType: petType.value || currentPetType,
        stage:   typeof getLifeStage === 'function' ? getLifeStage().label : '?',
        money, hunger: Math.ceil(hunger), happiness: Math.floor(happiness),
        energy: Math.floor(energy), cleanliness: Math.floor(cleanliness),
        health: Math.floor(health), age: Math.floor(age),
        difficulty: currentDifficulty,
        savingsBalance: savingsBalance.toFixed(2),
        savingsGoal: savingsGoal.value,
        hasMedicalCondition: petMedicalStatus.condition !== null,
        medicalConditionName: petMedicalStatus.condition ? petMedicalStatus.condition.name : null,
        medicalTreatmentCost: petMedicalStatus.condition ? petMedicalStatus.condition.treatmentCost : null,
        stockCount: stockPortfolio.length
    };
};