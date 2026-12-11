const CHATBOT_QUESTIONS = [
    {
        text: 'My pet is hungry — what do I do?',
        response: (s) => {
            const urgent = s.hunger >= 80;
            return urgent
                ? `${s.petName || 'Your pet'} is starving (hunger at ${s.hunger}%)! Feed them immediately — it costs $5 and you have $${s.money}. If you're short on money, do a quick chore first!`
                : `${s.petName || 'Your pet'}'s hunger is at ${s.hunger}%. Click the Feed button ($5) to fill them up. Try to keep hunger below 70% to avoid health penalties.`;
        }
    },
    {
        text: 'My pet has low energy — help!',
        response: (s) => {
            const tired = s.energy <= 20;
            return tired
                ? `${s.petName || 'Your pet'} is exhausted (energy at ${s.energy}%)! Hit the Rest button — it's completely free and restores 20 energy. Do it now before health starts dropping!`
                : `Energy is at ${s.energy}%. Click Rest (free) any time to recover 20 energy. Keep in mind resting lowers happiness slightly, so balance it with playing.`;
        }
    },
    {
        text: 'How do I earn more money?',
        response: (s) => {
            return `You have $${s.money} right now. The four chore buttons earn money on a 30-second cooldown:\n\n• Do Dishes — +$5\n• Take Trash — +$5\n• Clean Room — +$7\n• Laundry — +$9\n\nLaundry pays the most! Do all four back-to-back every 30 seconds for $26 per cycle. You can also invest in stocks from the Wallet page for bigger (riskier) gains.`;
        }
    },
    {
        text: 'My pet\'s health is dropping!',
        response: (s) => {
            if (s.hasMedicalCondition) {
                return `🩺 ${s.petName || 'Your pet'} has ${s.medicalConditionName}! Go to the Vet button and treat it — it costs $${s.medicalTreatmentCost}. Untreated conditions drain health every turn. You have $${s.money}.`;
            }
            if (s.health <= 30) {
                return `Critical! Health at ${s.health}%. Visit the Vet ($20) right away for a big health boost. Also check: hunger over 85%, energy under 15%, happiness under 20%, or cleanliness under 20% all drain health passively.`;
            }
            return `Health is at ${s.health}% — keep an eye on it! Health drops when hunger is very high, energy is very low, happiness is low, or your pet is sick. Visit the Vet ($20) for a +40 health boost, or Clean ($2) for a small +3 bonus.`;
        }
    },
    {
        text: 'How does the savings account work?',
        response: () => {
            return `The Savings Account earns 0.5% interest per game cycle — that's roughly 30% annually if you keep money in there!\n\nGo to the Wallet page and click Deposit to move money from your wallet into savings. Withdraw it any time. The interest adds up automatically in the background, so the more you save and the longer you leave it, the more you earn.`;
        }
    },
    {
        text: 'Should I invest in stocks?',
        response: (s) => {
            return `Stocks are risky but rewarding! Here's the breakdown:\n\n🔵 Blue Chip — $10 cost, 75% win chance, +$15 profit\n🟠 Growth — $30 cost, 60% win chance, +$45 profit\n🔴 Penny — $50 cost, 50% win chance, +$100 profit\n\nYou have $${s.money} right now. Blue Chip is the safest bet. Penny Stocks are high-risk, high-reward. Stocks resolve after 60 seconds — check the Wallet page to see results. Never invest money you can't afford to lose!`;
        }
    },
    {
        text: 'My pet is sick — what now?',
        response: (s) => {
            if (s.hasMedicalCondition) {
                return `${s.petName || 'Your pet'} has ${s.medicalConditionName} and it costs $${s.medicalTreatmentCost} to treat. Click the Vet button — it'll show the treatment option automatically. You have $${s.money}. If you can't afford it, do chores fast! Untreated illness drains health every turn.`;
            }
            return `${s.petName || 'Your pet'} doesn't appear to have a condition right now — good! There's a small random chance of illness appearing each game cycle. Keep health above 50% and visit the vet regularly to stay on top of it.`;
        }
    },
    {
        text: 'What are the life stages?',
        response: (s) => {
            const next = s.stage === 'Baby' ? 'Young at age 50' : s.stage === 'Young' ? 'Adult at age 99' : 'fully grown Adult';
            return `${s.petName || 'Your pet'} is currently a ${s.stage} (age ${s.age} days). Life stages:\n\n🐣 Baby — ages 0–49\n🐾 Young — ages 50–98\n🦴 Adult — age 99+\n\n${s.stage !== 'Adult' ? `Next up: ${next}.` : 'Your pet is fully grown!'} Each stage changes the pet\'s appearance in the image.`;
        }
    },
    {
        text: 'What difficulty should I pick?',
        response: (s) => {
            const tips = {
                easy:   'Easy mode — stats decay slowly. Great for learning the game or if you want a relaxed experience.',
                normal: 'Normal mode — balanced challenge. Stats decay at a moderate pace. Recommended for most players.',
                hard:   'Hard mode — stats drop fast and health damage is higher. You need to stay on top of chores and care constantly!'
            };
            const current = tips[s.difficulty] || 'No difficulty set yet.';
            return `You're currently on: ${s.difficulty.charAt(0).toUpperCase() + s.difficulty.slice(1)}.\n\n${current}\n\nYou can only change difficulty by starting a new game. Pick Easy if you're new, Normal for a fun challenge, Hard if you want a real test.`;
        }
    },
    {
        text: 'Give me a tip right now!',
        response: (s) => {
            // Context-aware tip based on worst stat
            if (s.hasMedicalCondition)   return `Treat ${s.medicalConditionName} immediately ($${s.medicalTreatmentCost}) — illness drains health every turn!`;
            if (s.hunger >= 75) return `Hunger is dangerously high at ${s.hunger}%! Feed ${s.petName || 'your pet'} before health starts dropping.`;
            if (s.health <= 35) return `Health is critically low at ${s.health}%! Visit the Vet ($20) for a +40 health boost right now.`;
            if (s.energy <= 20) return `Energy is nearly gone at ${s.energy}%! Hit Rest (free) immediately.`;
            if (s.happiness <= 25) return `${s.petName || 'Your pet'} is very unhappy (${s.happiness}%). Play with them ($2) for a big happiness boost.`;
            if (s.cleanliness <= 25) return `Cleanliness is low at ${s.cleanliness}%! Clean your pet ($2) before it starts hurting health.`;
            if (s.money < 5)  return `You're almost broke ($${s.money})! Do all four chores as fast as possible — Laundry pays the most at $9.`;
            if (parseInt(s.savingsGoal) > 0 && s.money > 30)
                                          return `You have $${s.money} sitting idle! Consider depositing some into savings — it earns 0.5% interest per cycle.`;
            return `${s.petName || 'Your pet'} looks pretty good right now! Keep doing chores regularly, keep hunger below 70%, and check in every minute or so.`;
        }
    }
];

// ── CHATBOT INIT ───────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('chatbotToggle');
    const closeBtn = document.getElementById('chatbotClose');
    const window_ = document.getElementById('chatbotWindow');
    const messagesDiv = document.getElementById('chatbotMessages');
    const questionsDiv= document.getElementById('chatbotQuestions');

    if (!toggle || !window_ || !messagesDiv || !questionsDiv) return;

    let opened = false;

    // Toggle open/close
    toggle.addEventListener('click', () => {
        const isOpen = window_.classList.contains('open');
        if (isOpen) {
            window_.classList.remove('open');
        } else {
            window_.classList.add('open');
            if (!opened) {
                opened = true;
                addBotMessage("👋 Hi! I'm Dr. Paws, your pet care advisor. What would you like to know?");
                renderQuestions();
            }
        }
    });

    closeBtn.addEventListener('click', () => {
        window_.classList.remove('open');
    });

    function addBotMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-msg bot';
        // Support newlines in response strings
        msg.innerHTML = text.replace(/\n/g, '<br>');
        messagesDiv.appendChild(msg);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-msg user';
        msg.textContent = text;
        messagesDiv.appendChild(msg);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function renderQuestions() {
        questionsDiv.innerHTML = '';
        CHATBOT_QUESTIONS.forEach(q => {
            const btn = document.createElement('button');
            btn.className = 'chat-question-btn';
            btn.textContent = q.text;
            btn.addEventListener('click', () => handleQuestion(q));
            questionsDiv.appendChild(btn);
        });
    }

    function handleQuestion(q) {
        addUserMessage(q.text);

        // Get live game state if available, else use empty defaults
        const state = (typeof window.getGameState === 'function')
            ? window.getGameState()
            : { petName: 'your pet', money: 0, hunger: 0, happiness: 100, energy: 100,
                cleanliness: 100, health: 100, age: 0, difficulty: 'normal',
                stage: 'Baby', savingsBalance: '0.00', savingsGoal: '0',
                hasMedicalCondition: false, medicalConditionName: null,
                medicalTreatmentCost: null, stockCount: 0 };

        const answer = typeof q.response === 'function' ? q.response(state) : q.response;

        // Small delay so it feels like a reply
        setTimeout(() => addBotMessage(answer), 300);
    }
});