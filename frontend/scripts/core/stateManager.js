export class StateManager {
    constructor() {
        this.state = {
            score: parseInt(localStorage.getItem('score')) || 0,
            currentLevel: parseInt(localStorage.getItem('currentLevel')) || 1,
            completedLevels: JSON.parse(localStorage.getItem('completedLevels')) || [],
            badges: JSON.parse(localStorage.getItem('badges')) || [],
            rank: 'Internet Noob'
        };
        
        if (!Array.isArray(this.state.completedLevels)) this.state.completedLevels = [];
        if (!Array.isArray(this.state.badges)) this.state.badges = [];
        
        this.stateChangeCallbacks = [];
        this.badgeUnlockedCallbacks = [];
        
        this.updateRank();
    }

    getState() {
        return this.state;
    }

    setState(updates) {
        this.state = { ...this.state, ...updates };
        this.saveState();
    }

    updateScore(points) {
        this.state.score += points;
        // Optionally prevent negative score
        if (this.state.score < 0) this.state.score = 0;
        this.updateRank();
        this.checkBadges();
        this.saveState();
    }

    updateRank() {
        const score = this.state.score;
        if (score < 20) this.state.rank = "Internet Noob";
        else if (score < 50) this.state.rank = "Getting Smarter";
        else if (score < 80) this.state.rank = "Cyber Defender";
        else this.state.rank = "Scam Slayer";
    }

    checkBadges() {
        const score = this.state.score;
        const newBadges = [];
        
        if (score >= 20 && !this.state.badges.includes("First Win")) newBadges.push("First Win");
        if (score >= 50 && !this.state.badges.includes("Rising Star")) newBadges.push("Rising Star");
        if (score >= 80 && !this.state.badges.includes("Security Expert")) newBadges.push("Security Expert");
        
        if (newBadges.length > 0) {
            this.state.badges.push(...newBadges);
            newBadges.forEach(badge => {
                this.badgeUnlockedCallbacks.forEach(cb => cb(badge));
            });
        }
    }

    onStateChange(callback) {
        this.stateChangeCallbacks.push(callback);
    }

    onBadgeUnlocked(callback) {
        this.badgeUnlockedCallbacks.push(callback);
    }

    saveState() {
        localStorage.setItem('score', this.state.score);
        localStorage.setItem('currentLevel', this.state.currentLevel);
        localStorage.setItem('completedLevels', JSON.stringify(this.state.completedLevels));
        localStorage.setItem('badges', JSON.stringify(this.state.badges));
        
        this.stateChangeCallbacks.forEach(cb => cb(this.state));
    }
}
