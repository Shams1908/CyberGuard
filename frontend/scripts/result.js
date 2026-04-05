document.addEventListener('DOMContentLoaded', () => {
    const finalScoreEl = document.getElementById('final-score');
    const finalRankEl = document.getElementById('final-rank');
    const feedbackMsgEl = document.getElementById('feedback-msg');
    const submitSection = document.getElementById('submit-section');
    const playerNameInput = document.getElementById('player-name');
    const submitScoreBtn = document.getElementById('submit-score-btn');
    const leaderboardList = document.getElementById('leaderboard-list');
    const playAgainBtn = document.getElementById('play-again-btn');

    // Score animation
    const targetScore = parseInt(localStorage.getItem('score')) || 0;
    
    // Initial hidden state for reveal
    finalRankEl.style.opacity = '0';
    feedbackMsgEl.style.opacity = '0';
    finalRankEl.style.transition = 'opacity 0.8s ease-in-out';
    feedbackMsgEl.style.transition = 'opacity 0.8s ease-in-out';

    let currentScore = 0;
    const duration = 1500;
    const startTime = performance.now();

    function animateScore(time) {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        currentScore = Math.floor(easeProgress * targetScore);
        finalScoreEl.textContent = currentScore;

        if (progress < 1) {
            requestAnimationFrame(animateScore);
        } else {
            finalScoreEl.textContent = targetScore;
            
            // Rank reveal logic
            let rank = '';
            let feedback = '';

            if (targetScore < 20) {
                rank = 'Internet Noob';
                feedback = 'Hackers would love you. Stay alert.';
            } else if (targetScore < 50) {
                rank = 'Getting Smarter';
                feedback = 'Keep learning. You\'re getting there.';
            } else if (targetScore < 80) {
                rank = 'Cyber Defender';
                feedback = 'Strong instincts. Stay sharp.';
            } else {
                rank = 'Scam Slayer';
                feedback = "You're basically unhackable.";
            }

            finalRankEl.textContent = rank;
            feedbackMsgEl.textContent = feedback;
            
            // Trigger rank reveal
            setTimeout(() => {
                finalRankEl.style.opacity = '1';
                feedbackMsgEl.style.opacity = '1';
            }, 200);
        }
    }
    
    requestAnimationFrame(animateScore);

    // API Base URL
    const API_URL = 'http://localhost:3000';

    // Fetch and display leaderboard
    async function fetchLeaderboard() {
        try {
            const response = await fetch(`${API_URL}/leaderboard`);
            const data = await response.json();
            
            if (data.success && data.data) {
                renderLeaderboard(data.data);
            } else {
                leaderboardList.innerHTML = '<li>Error loading leaderboard.</li>';
            }
        } catch (error) {
            console.error('Failed to fetch leaderboard:', error);
            leaderboardList.innerHTML = '<li>Error loading leaderboard.</li>';
        }
    }

    function renderLeaderboard(scores) {
        leaderboardList.innerHTML = '';
        
        if (scores.length === 0) {
            leaderboardList.innerHTML = '<li><span class="lb-name">No scores yet. Be the first!</span></li>';
            return;
        }

        scores.slice(0, 10).forEach((entry, index) => {
            const li = document.createElement('li');
            li.style.animationDelay = `${index * 0.15}s`;
            
            if (index < 3) {
                li.classList.add('top-3');
            }
            
            const position = index + 1;
            const nameEl = document.createElement('span');
            nameEl.className = 'lb-name';
            nameEl.textContent = `${position}. ${entry.name}`;
            
            const scoreEl = document.createElement('span');
            scoreEl.className = 'lb-score';
            scoreEl.textContent = entry.score;
            
            li.appendChild(nameEl);
            li.appendChild(scoreEl);
            leaderboardList.appendChild(li);
        });
    }

    // Initial fetch
    fetchLeaderboard();

    // Submit score
    submitScoreBtn.addEventListener('click', async () => {
        const name = playerNameInput.value.trim();
        if (!name) {
            alert('Please enter your name.');
            return;
        }
        
        submitScoreBtn.disabled = true;
        submitScoreBtn.textContent = 'Submitting...';

        try {
            const response = await fetch(`${API_URL}/score`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, score })
            });
            const data = await response.json();
            
            if (data.success) {
                submitSection.innerHTML = '<p style="color: var(--neon-green); font-weight: bold;">Score submitted successfully!</p>';
                fetchLeaderboard();
            } else {
                alert('Failed to submit score.');
                submitScoreBtn.disabled = false;
                submitScoreBtn.textContent = 'Submit Score';
            }
        } catch (error) {
            console.error('Failed to submit score:', error);
            alert('Failed to submit score. Try again later.');
            submitScoreBtn.disabled = false;
            submitScoreBtn.textContent = 'Submit Score';
        }
    });

    // Play again functionality
    playAgainBtn.addEventListener('click', () => {
        localStorage.removeItem('score');
        localStorage.removeItem('currentLevel');
        localStorage.removeItem('completedLevels');
        window.location.href = 'game.html';
    });
});
