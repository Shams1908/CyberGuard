const game = {
    // Player Stats & State
    username: "GUEST_OP",
    xp: 0, saved: 0, lost: 0, level: 1, maxLevel: 6,
    usedScenarios: [], activeAttack: null,
    attacksDetected: 0, missionLogs: [],

    // Badge System
    earnedBadges: [],
    equippedBadges: [],

    badgeData: [
        { id: 'b1', icon: '🛡️', name: 'FIRST DEFENSE', desc: 'Complete Level 1', condition: () => game.level > 1 },
        { id: 'b2', icon: '🦅', name: 'EAGLE EYE', desc: 'Detect 3 Threats', condition: () => game.attacksDetected >= 3 },
        { id: 'b3', icon: '💰', name: 'CASH SECURE', desc: 'Save $3,000', condition: () => game.saved >= 3000 },
        { id: 'b4', icon: '✨', name: 'FLAWLESS', desc: 'Reach Lvl 4 with $0 Lost', condition: () => game.level >= 4 && game.lost === 0 },
        { id: 'b5', icon: '💀', name: 'ZERO DAY', desc: 'Complete all levels', condition: () => game.level > 6 }
    ],

    scenarios: [
        { type: 'email', topic: 'Phishing', sender: 'it-security@micros0ft-verify.com', url: '', content: 'Urgent: Login detected from Moscow. Verify your account now.', clue: 'Spoofed domain: micros0ft (with a zero).', isPhish: true },
        { type: 'browser', topic: 'Fake Site', sender: '', url: 'https://secure.paypa1-login.com', content: 'Account suspended. Enter credentials to unlock.', clue: 'Phishing URL: paypa1.com (uses a number 1).', isPhish: true },
        { type: 'email', topic: 'Legit Comms', sender: 'hr@yourcompany.com', url: '', content: 'Please review the updated holiday schedule.', clue: 'This is a legitimate internal email.', isPhish: false },
        { type: 'browser', topic: 'Safe Browsing', sender: '', url: 'https://accounts.google.com/login', content: 'Sign in to continue to Gmail.', clue: 'This is the official Google login page.', isPhish: false },
        { type: 'browser', topic: 'Brute Force', sender: '', url: 'https://admin.portal.net', content: 'ALERT: 50 failed login attempts detected on your ID.', clue: 'Pattern suggests brute force attack.', isPhish: true }
    ],

    intelData: [
        { t: 'PHISHING', d: 'Fake emails designed to steal your credentials.' },
        { t: 'BRUTE FORCE', d: 'Attempting every possible password combination rapidly.' },
        { t: 'LOOK-ALIKE DOMAINS', d: 'URLs that look legit but have typos (e.g., paypa1).' },
        { t: 'SOCIAL ENG', d: 'Manipulating people into sharing secret data.' }
    ],

    router: (id) => {
        document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
        document.getElementById('view-' + id).classList.remove('hidden');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const nav = document.getElementById('nav-' + id);
        if (nav) nav.classList.add('active');

        if (id === 'terminal') game.renderMap();
        if (id === 'behavior') game.renderBehavior();
        if (id === 'profile') game.renderProfile();
        if (id === 'intel') game.renderIntel();
        if (id === 'ranks') game.renderRanks();
    },

    // ... [KEEP YOUR EXISTING renderMap and startSim FUNCTIONS HERE] ...
    renderMap: () => {
        const map = document.getElementById('game-map');
        const levelData = [
            { name: 'LVL 1', icon: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>' },
            { name: 'LVL 2', icon: '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>' },
            { name: 'LVL 3', icon: '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/>' },
            { name: 'LVL 4', icon: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>' },
            { name: 'LVL 5', icon: '<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S8.33 8 7.5 8 6 8.67 6 9.5 6.67 11 7.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H7.89c.8 2.04 2.78 3.5 5.11 3.5z"/>' },
            { name: 'BOSS', icon: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>' }
        ];

        if (map.children.length > 1) {
            for (let i = 1; i <= game.maxLevel; i++) {
                const n = document.getElementById('node-' + i);
                if (n) {
                    if (i < game.level) n.className = 'level-node completed';
                    else if (i === game.level) n.className = 'level-node active-node';
                    else n.className = 'level-node locked';
                }
            }
            return;
        }

        map.innerHTML = '';
        for (let i = 1; i <= game.maxLevel; i++) {
            const data = levelData[i - 1];
            const node = document.createElement('div');
            node.id = 'node-' + i;

            if (i < game.level) node.className = 'level-node completed';
            else if (i === game.level) node.className = 'level-node active-node';
            else node.className = 'level-node locked';

            node.innerHTML = `<div class="node-content"><svg class="node-icon" viewBox="0 0 24 24">${data.icon}</svg><span class="node-text">${data.name}</span></div>`;
            node.onclick = () => { if (i <= game.level) game.startSim(i); };
            map.appendChild(node);
        }
    },

    startSim: (lvl) => {
        if (lvl < game.level) { alert("Mission already completed. Check Behavior Logs."); return; }
        game.router('sim');
        const arena = document.getElementById('sim-arena');

        let rand;
        do { rand = Math.floor(Math.random() * game.scenarios.length); }
        while (game.usedScenarios.includes(rand) && game.usedScenarios.length < game.scenarios.length);

        game.activeAttack = game.scenarios[rand];
        const attack = game.activeAttack;

        if (attack.type === 'email') {
            arena.innerHTML = `<div class="browser-chrome" style="color:var(--green)">SECURE INBOX</div><div class="sim-content"><strong>From:</strong> ${attack.sender}<br><br><p>${attack.content}</p><br><button class="btn-brutal" style="background:#007bff; color:white; border:none;" onclick="game.processAction('click')">INTERACT / CLICK LINK</button></div>`;
        } else {
            arena.innerHTML = `<div class="browser-chrome"><span style="color:var(--green)">🔒 ${attack.url}</span></div><div class="sim-content" style="text-align:center;"><h3 style="margin-top:20px;">AUTHENTICATION REQUIRED</h3><input type="password" placeholder="Password" style="width:100%; padding:10px; margin:20px 0; border:1px solid #ccc;"><button class="btn-brutal" style="background:#000; color:#fff; width:100%;" onclick="game.processAction('click')">SIGN IN</button></div>`;
        }
    },

    processAction: (action) => {
        const isPhish = game.activeAttack.isPhish;
        game.router('result');
        const status = document.getElementById('res-status');
        const clue = document.getElementById('res-clue');
        const badgeNotif = document.getElementById('res-badge');
        badgeNotif.innerHTML = ""; // reset

        let success = false;
        if ((action === 'report' && isPhish) || (action === 'click' && !isPhish)) {
            success = true;
            game.xp += 100; game.saved += 1500;
            game.attacksDetected++;
            if (game.level <= game.maxLevel) game.level++;
            status.innerHTML = "<span class='neon-green'>THREAT NEUTRALIZED</span>";
            clue.innerText = "Good job. " + game.activeAttack.clue;
        } else {
            game.lost += 2000;
            status.innerHTML = "<span class='neon-red'>BREACH DETECTED</span>";
            clue.innerText = "Mistake logged. " + game.activeAttack.clue;
        }

        game.missionLogs.push({
            lvl: game.level - (success ? 1 : 0),
            topic: game.activeAttack.topic,
            status: success ? 'PASS' : 'FAIL',
            risk: success ? 'AVOIDED' : 'HIGH EXPOSURE'
        });

        // --- BADGE UNLOCK LOGIC ---
        game.badgeData.forEach(b => {
            if (!game.earnedBadges.includes(b.id) && b.condition()) {
                game.earnedBadges.push(b.id);
                badgeNotif.innerHTML += `<div>🏅 ACHIEVEMENT UNLOCKED: ${b.name}</div>`;
            }
        });

        document.getElementById('ui-score').innerText = game.xp;
        document.getElementById('ui-saved').innerText = "$" + game.saved;
        document.getElementById('ui-lost').innerText = "$" + game.lost;
    },

    // --- PROFILE & BADGE SYSTEM ---
    saveAlias: () => {
        const input = document.getElementById('alias-input').value.toUpperCase();
        if (input.trim() !== '') {
            game.username = input;
            alert("ALIAS UPDATED TO: " + game.username);
        }
    },

    toggleBadge: (id) => {
        if (!game.earnedBadges.includes(id)) return; // Locked

        const idx = game.equippedBadges.indexOf(id);
        if (idx > -1) {
            game.equippedBadges.splice(idx, 1); // Unequip
        } else {
            if (game.equippedBadges.length >= 3) {
                alert("Maximum 3 badges equipped. Unequip one first.");
                return;
            }
            game.equippedBadges.push(id); // Equip
        }
        game.renderProfile(); // re-render to update classes
    },

    renderProfile: () => {
        const locker = document.getElementById('badge-locker');
        const equippedZone = document.getElementById('equipped-badges-display');

        // Render Locker
        locker.innerHTML = game.badgeData.map(b => {
            const isUnlocked = game.earnedBadges.includes(b.id);
            const isEquipped = game.equippedBadges.includes(b.id);
            return `
                <div class="badge-card ${isUnlocked ? 'unlocked' : ''} ${isEquipped ? 'equipped' : ''}" onclick="game.toggleBadge('${b.id}')">
                    <div class="badge-icon">${b.icon}</div>
                    <div class="badge-name">${isUnlocked ? b.name : '???'}</div>
                    <div class="badge-desc">${b.desc}</div>
                </div>
            `;
        }).join('');

        // Render Equipped Zone
        equippedZone.innerHTML = game.equippedBadges.map(id => {
            const b = game.badgeData.find(x => x.id === id);
            return `<div class="equipped-mini" title="${b.name}">${b.icon}</div>`;
        }).join('');

        if (game.equippedBadges.length === 0) {
            equippedZone.innerHTML = '<span style="color:#666; font-size:0.8rem; margin-top:10px;">NO BADGES EQUIPPED</span>';
        }
    },

    // ... [KEEP YOUR EXISTING renderBehavior, renderIntel, renderRanks functions] ...
    renderBehavior: () => {
        let score = 0;
        if (game.missionLogs.length > 0) {
            const passes = game.missionLogs.filter(l => l.status === 'PASS').length;
            score = Math.round((passes / game.missionLogs.length) * 100);
        }
        const awBox = document.getElementById('b-awareness');
        awBox.innerText = score + "%";
        if (score < 50) { awBox.style.color = "var(--red)"; awBox.style.textShadow = "0 0 15px var(--red)"; }
        else { awBox.style.color = "cyan"; awBox.style.textShadow = "0 0 15px cyan"; }

        document.getElementById('b-detected').innerText = game.attacksDetected;
        const tbody = document.getElementById('b-logs');
        tbody.innerHTML = game.missionLogs.map(l => `<tr><td>${l.lvl}</td><td>${l.topic}</td><td class="${l.status === 'PASS' ? 'status-pass' : 'status-fail'}">${l.status}</td><td>${l.risk}</td></tr>`).join('');
    },

    renderIntel: () => {
        const container = document.getElementById('flash-container');
        container.innerHTML = game.intelData.map(item => `<div class="flashcard"><h3 style="color:var(--green); margin-bottom:10px;">${item.t}</h3><p style="color:#aaa;">${item.d}</p></div>`).join('');
    },

    renderRanks: () => {
        const tbody = document.querySelector('#leaderboard-body');

        // Use the custom username and map equipped badges to the name!
        let equippedIcons = game.equippedBadges.map(id => game.badgeData.find(b => b.id === id).icon).join(' ');
        let displayName = `${game.username} ${equippedIcons}`;

        const data = [
            { n: 'OP_NEO', s: 5200 }, { n: 'GHOST', s: 4100 }, { n: displayName, s: game.xp, isUser: true }
        ].sort((a, b) => b.s - a.s);

        tbody.innerHTML = data.map((u, i) => `
            <tr style="${u.isUser ? 'background:rgba(0,255,0,0.1);' : ''}">
                <td>0${i + 1}</td><td>${u.n}</td><td>${u.s}</td>
            </tr>
        `).join('');
    }
};

/* --- VISUALS --- */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
const drops = Array(Math.floor(canvas.width / 20)).fill(1);
function matrix() {
    ctx.fillStyle = 'rgba(0,0,0,0.05)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0F0'; ctx.font = '15px monospace';
    drops.forEach((y, i) => {
        ctx.fillText(String.fromCharCode(Math.random() * 128), i * 20, y * 20);
        if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(matrix, 50);

const stream = document.getElementById('fake-data');
setInterval(() => {
    if (stream) {
        stream.innerHTML += `<div>> intercepting packet ${Math.floor(Math.random() * 9999)}...</div>`;
        if (stream.childElementCount > 10) stream.removeChild(stream.firstChild);
    }
}, 800);

window.onload = () => game.router('home');