// SCRIPT.JS - Interactive Dossier Logic for Pavi Anna's Corporate Birthday Roast

document.addEventListener('DOMContentLoaded', () => {
    // 1. DATA AND CONSTANTS
    const BIRTH_DATE = '1996-08-17'; // Set birth date to August 17, 1996
    
    const ROAST_LEVELS = {
        1: {
            label: "MILD SHIELD",
            class: "text-green",
            tempWidth: "20%",
            color: "var(--neon-green)",
            text: "Pavi Anna started off as a normal colleague on a Slack call. He talked politely, acted professional, and pretended he didn't steal food. A very mild, deceptive beginning to a lifelong sibling hazard."
        },
        2: {
            label: "CONVERSATIONAL GLITCH",
            class: "text-cyan",
            tempWidth: "40%",
            color: "var(--neon-cyan)",
            text: "Warning! Our first phone call lasted for over an hour. How does one person speak for so long about their personal life? I suspect he was using it as a tactical diversion to avoid doing his actual project tasks."
        },
        3: {
            label: "OFFICE MENACE",
            class: "text-gold",
            tempWidth: "60%",
            color: "var(--neon-gold)",
            text: "Meeting him at the Bangalore office confirmed my worst fears. He immediately claimed the desk next to me, hijacked my snacks, and convinced the entire office that he is a senior mentor while doing zero actual work."
        },
        4: {
            label: "RESORT ESCAPIST",
            class: "text-purple",
            tempWidth: "80%",
            color: "var(--neon-purple)",
            text: "We went on an office trip to The Vanya Resort, where he showcased his ultimate superpower: eating 80% of the banana leaf meal. He then coordinate-escaped and left the company in the exact same month as me to avoid HR reports."
        },
        5: {
            label: "PIP LEVEL (SIBLING OVERLOAD)",
            class: "text-red",
            tempWidth: "100%",
            color: "var(--neon-red)",
            text: "CRITICAL REACTION! Even though we escaped that office, live in different cities, and he is busy jogging, walking, and dieting away his carbs, he still continues to annoy me daily as a long-distance brother. Happy Birthday to the only colleague who successfully upgraded himself to my permanent brother!"
        }
    };

    // Emojis for the celebratory explosion (Office / Corporate theme mixed with celebration)
    const CELEBRATION_EMOJIS = ['💻', '☕', '📊', '📈', '🚀', '🎂', '🍰', '👊', '❤️', '🚨', '🤡', '🎉', '🎁'];
    const HEART_EMOJIS = ['❤️', '💖', '💘', '💝', '✨'];

    // 2. ELEMENT REFERENCES
    const terminalOverlay = document.getElementById('terminalOverlay');
    const decryptBtn = document.getElementById('decryptBtn');
    const mainApp = document.getElementById('mainApp');
    const daysCounter = document.getElementById('daysCounter');
    
    // Gallery flips for mobile tap
    const flipCards = document.querySelectorAll('.flip-card');
    
    // Roast Slider
    const roastSlider = document.getElementById('roastSlider');
    const tempBar = document.getElementById('tempBar');
    const reactorTemp = document.getElementById('reactorTemp');
    const burnStage = document.getElementById('burnStage');
    const roastText = document.getElementById('roastText');
    const reactorDisplay = document.querySelector('.reactor-display');
    
    // Lockbox
    const lockbox = document.getElementById('lockbox');
    const vaultFront = document.getElementById('vaultFront');
    const vaultBack = document.getElementById('vaultBack');
    const unlockBtn = document.getElementById('unlockBtn');
    const lockAgainBtn = document.getElementById('lockAgainBtn');
    
    // Celebration
    const celebrateBtn = document.getElementById('celebrateBtn');

    // Synth Audio Generator for retro system effects
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playBeep(freq, type, duration) {
        if (!audioCtx) return;
        try {
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = type || 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
            
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.log("Audio play blocked by browser config");
        }
    }

    // 3. PAGE INITIALIZATION & DECRYPTION FLOW
    decryptBtn.addEventListener('click', () => {
        playBeep(440, 'triangle', 0.1);
        setTimeout(() => playBeep(880, 'sine', 0.15), 100);
        
        decryptBtn.disabled = true;
        const btnText = decryptBtn.querySelector('.btn-text');
        btnText.innerText = "DECRYPTING INTEL...";
        
        // Typing/Decrypting simulation effect
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            if (progress >= 100) {
                clearInterval(interval);
                
                // Hide overlay and show content
                terminalOverlay.classList.add('fade-out');
                mainApp.classList.remove('hidden');
                
                setTimeout(() => {
                    mainApp.classList.add('fade-in');
                    terminalOverlay.style.display = 'none';
                    // Trigger Counter animation
                    animateDaysCounter();
                    // Load initial roast text
                    updateRoastLevel(1);
                    
                    // Welcome sound
                    playBeep(600, 'sine', 0.2);
                    setTimeout(() => playBeep(1200, 'sine', 0.3), 150);
                }, 800);
            } else {
                playBeep(300 + progress * 5, 'square', 0.05);
            }
        }, 150);
    });

    // 4. DAYS CALCULATOR
    function animateDaysCounter() {
        const today = new Date();
        const start = new Date(BIRTH_DATE);
        
        // Calculate exact days
        const diffTime = Math.abs(today - start);
        const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        // Counting up animation
        let currentCount = Math.max(0, totalDays - 100); // Start slightly below for effect
        const step = Math.ceil(100 / 60); // Animate in ~1 second (60fps)
        
        const countInterval = setInterval(() => {
            currentCount += step;
            if (currentCount >= totalDays) {
                currentCount = totalDays;
                clearInterval(countInterval);
            }
            daysCounter.innerText = currentCount.toLocaleString() + " DAYS";
        }, 16);
    }

    // 5. GALLERY FLIP BEHAVIOR (Mainly for mobile tap support)
    flipCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Toggle flip class
            card.classList.toggle('flipped');
            playBeep(250, 'triangle', 0.08);
        });
    });

    // 6. ROAST LEVEL SIMULATOR
    roastSlider.addEventListener('input', (e) => {
        const level = parseInt(e.target.value);
        updateRoastLevel(level);
    });

    function updateRoastLevel(level) {
        const data = ROAST_LEVELS[level];
        
        // Update bar styling
        tempBar.style.width = data.tempWidth;
        tempBar.style.backgroundColor = data.color;
        tempBar.style.boxShadow = `0 0 10px ${data.color}`;
        
        // Update label text and class
        reactorTemp.innerText = data.label;
        reactorTemp.className = data.class;
        burnStage.innerText = `${level}/5`;
        
        // Update insult text
        roastText.innerText = data.text;
        
        // Custom sound by level frequency
        playBeep(200 + (level * 150), level === 5 ? 'sawtooth' : 'triangle', 0.1);
        
        // Level 5 reactor shake
        if (level === 5) {
            reactorDisplay.classList.add('shaking');
        } else {
            reactorDisplay.classList.remove('shaking');
        }
    }

    // 7. WHOLESOME VAULT UNLOCK
    unlockBtn.addEventListener('click', () => {
        playBeep(350, 'sine', 0.15);
        setTimeout(() => playBeep(700, 'sine', 0.3), 150);
        
        vaultFront.style.display = 'none';
        vaultBack.classList.remove('hidden');
        lockbox.classList.add('unlocked');
        
        // Spawn floating hearts
        startHeartGlowShower();
    });

    lockAgainBtn.addEventListener('click', () => {
        playBeep(200, 'triangle', 0.2);
        vaultBack.classList.add('hidden');
        vaultFront.style.display = 'flex';
        lockbox.classList.remove('unlocked');
        stopHeartGlowShower();
    });

    // Wholesome Heart shower
    let heartShowerInterval = null;
    function startHeartGlowShower() {
        if (heartShowerInterval) clearInterval(heartShowerInterval);
        
        heartShowerInterval = setInterval(() => {
            // Spawn hearts centered around the lockbox area
            const rect = lockbox.getBoundingClientRect();
            const x = rect.left + Math.random() * rect.width;
            const y = rect.top + Math.random() * rect.height;
            spawnEmojiParticle(x, y, HEART_EMOJIS);
        }, 300);
    }

    function stopHeartGlowShower() {
        if (heartShowerInterval) {
            clearInterval(heartShowerInterval);
            heartShowerInterval = null;
        }
    }

    // 8. CELEBRATORY CHAOS particles
    celebrateBtn.addEventListener('click', (e) => {
        // Play festive sound arpeggio
        playBeep(523.25, 'sine', 0.1); // C5
        setTimeout(() => playBeep(659.25, 'sine', 0.1), 80); // E5
        setTimeout(() => playBeep(783.99, 'sine', 0.1), 160); // G5
        setTimeout(() => playBeep(1046.50, 'sine', 0.25), 240); // C6
        
        // Determine position
        const rect = celebrateBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Spawn 35 random emojis flying in all directions
        for (let i = 0; i < 35; i++) {
            setTimeout(() => {
                spawnEmojiParticle(x, y, CELEBRATION_EMOJIS);
            }, i * 15);
        }
    });

    // Particle Spawner Helper
    function spawnEmojiParticle(x, y, emojiList) {
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.innerText = emojiList[Math.floor(Math.random() * emojiList.length)];
        
        // Random directions
        const angle = Math.random() * Math.PI * 2;
        const velocity = 80 + Math.random() * 200;
        const destX = Math.cos(angle) * velocity;
        const destY = Math.sin(angle) * velocity - 100; // General bias upwards
        const rotation = -60 + Math.random() * 120;
        
        emoji.style.left = `${x}px`;
        emoji.style.top = `${y}px`;
        emoji.style.setProperty('--x', `${destX}px`);
        emoji.style.setProperty('--y', `${destY}px`);
        emoji.style.setProperty('--rot', `${rotation}deg`);
        
        document.body.appendChild(emoji);
        
        // Remove after animation completes
        setTimeout(() => {
            emoji.remove();
        }, 1800);
    }
});
