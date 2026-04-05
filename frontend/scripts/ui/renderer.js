export class Renderer {
    constructor(engine) {
        this.engine = engine;
        this.nodes = [
            document.getElementById('node-1'),
            document.getElementById('node-2'),
            document.getElementById('node-3'),
            document.getElementById('node-4'),
            document.getElementById('node-5')
        ];
        this.robot = document.getElementById('robot');
        this.scoreDisplay = document.getElementById('score-display');
        
        this.modalOverlay = document.getElementById('level-modal');
        this.modalTitle = document.getElementById('modal-title');
        this.modalScenario = document.getElementById('modal-scenario');
        this.modalChoices = document.getElementById('modal-choices');
        this.modalFeedback = document.getElementById('modal-feedback');
    }

    init() {
        this.rankDisplay = document.querySelector('.rank-value');

        this.engine.stateManager.onStateChange((state) => {
            this.updateUI();
        });

        this.engine.stateManager.onBadgeUnlocked((badge) => {
            this.showBadgeNotification(badge);
        });

        this.updateUI();
        // Give slight delay for layout calculation before scrolling
        setTimeout(() => this.scrollToActive(), 100);
        
        this.nodes.forEach(node => {
            node.addEventListener('click', () => {
                const id = parseInt(node.getAttribute('data-id'));
                console.log(`Node clicked: Level ${id}`);
                if (id <= this.engine.currentLevel) {
                    this.openLevelModal(id);
                }
            });
        });
    }

    updateUI() {
        this.scoreDisplay.textContent = this.engine.score;
        if (this.rankDisplay) {
            this.rankDisplay.textContent = this.engine.stateManager.getState().rank;
        }

        let activeNodeTop = null;

        this.nodes.forEach((node, index) => {
            const id = index + 1;
            node.classList.remove('completed', 'active');
            
            if (this.engine.completedLevels.includes(id)) {
                node.classList.add('completed');
            } else if (id === this.engine.currentLevel) {
                node.classList.add('active');
                activeNodeTop = node.offsetTop;
            }
        });
        
        if (activeNodeTop !== null) {
            this.robot.style.top = `${activeNodeTop + 40}px`;
        } else {
            this.robot.style.top = `${this.nodes[4].offsetTop + 40}px`;
        }
    }

    scrollToActive() {
        const activeNode = document.querySelector('.level-node.active') || this.nodes[4];
        if (activeNode) {
            const yOffset = -200; 
            const y = activeNode.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }

    openLevelModal(levelId) {
        const levelData = this.engine.getLevel(levelId);
        if (!levelData) return;

        this.modalTitle.textContent = levelData.title;
        this.modalScenario.textContent = levelData.scenario;
        this.modalChoices.innerHTML = '';
        this.modalFeedback.textContent = '';
        this.modalFeedback.className = 'modal-feedback';

        levelData.choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = choice.text;
            btn.addEventListener('click', () => this.handleChoiceClick(btn, levelId, choice));
            this.modalChoices.appendChild(btn);
        });

        this.modalOverlay.classList.add('visible');
    }

    handleChoiceClick(button, levelId, choice) {
        const allBtns = this.modalChoices.querySelectorAll('.choice-btn');
        allBtns.forEach(b => b.disabled = true);

        const isCorrect = this.engine.handleChoice(choice.isCorrect);
        
        this.modalFeedback.textContent = choice.explanation;
        this.modalFeedback.classList.add('visible');

        if (isCorrect) {
            button.classList.add('correct');
            this.modalFeedback.classList.add('correct-text');
        } else {
            button.classList.add('wrong');
            this.modalFeedback.classList.add('wrong-text');
        }

        setTimeout(() => {
            this.modalOverlay.classList.remove('visible');
            setTimeout(() => {
                if (isCorrect && levelId === this.engine.currentLevel) {
                    this.engine.completeLevel(levelId);
                    if (this.engine.completedLevels.length >= this.engine.levels.length) {
                        window.location.href = 'result.html';
                    } else {
                        this.scrollToActive();
                    }
                }
            }, 300);
        }, 1800);
    }

    showBadgeNotification(badge) {
        const popup = document.createElement('div');
        popup.className = 'badge-popup';
        popup.style.position = 'fixed';
        popup.style.bottom = '20px';
        popup.style.right = '20px';
        popup.style.background = 'rgba(0, 255, 136, 0.15)';
        popup.style.border = '1px solid #00ff88';
        popup.style.color = '#00ff88';
        popup.style.padding = '15px 25px';
        popup.style.borderRadius = '8px';
        popup.style.zIndex = '1000';
        popup.style.fontFamily = 'monospace, sans-serif';
        popup.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.3)';
        popup.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        popup.style.transform = 'translateY(20px)';
        popup.style.opacity = '0';
        popup.innerHTML = `🏆 BADGE UNLOCKED: <strong>${badge}</strong>`;
        
        document.body.appendChild(popup);
        
        // Trigger animation
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                popup.style.transform = 'translateY(0)';
                popup.style.opacity = '1';
            });
        });
        
        setTimeout(() => {
            popup.style.opacity = '0';
            popup.style.transform = 'translateY(20px)';
            setTimeout(() => popup.remove(), 500);
        }, 3000);
    }
}
