import { StateManager } from './stateManager.js';

export class GameEngine {
    constructor() {
        this.stateManager = new StateManager();
        this.levels = [
            {
                id: 1,
                title: "Phishing Attack",
                scenario: "You receive an urgent email from your bank asking you to verify your account details by clicking a link.",
                choices: [
                    { text: "Click the link and log in to fix the issue.", isCorrect: false, explanation: "Never click suspicious links. You just gave hackers your password!" },
                    { text: "Delete the email and log in manually via the official website.", isCorrect: true, explanation: "Great job! Always verify independently." },
                    { text: "Reply to the email asking if it's real.", isCorrect: false, explanation: "Replying confirms your email is active. Bad idea." }
                ]
            },
            {
                id: 2,
                title: "Password Security",
                scenario: "You need to create a new password for your email account.",
                choices: [
                    { text: "Use your dog's name and birth year (Rover2020).", isCorrect: false, explanation: "Too easy to guess using social engineering!" },
                    { text: "Use 'Password123' because it has letters and numbers.", isCorrect: false, explanation: "This is one of the most common passwords in the world." },
                    { text: "Use a long passphrase like 'BlueTurtleRunningFast*42'.", isCorrect: true, explanation: "Perfect! Long passphrases are much harder to crack." }
                ]
            },
            {
                id: 3,
                title: "Public Wi-Fi",
                scenario: "You are at a coffee shop and want to check your bank account.",
                choices: [
                    { text: "Connect to 'CoffeeShop_Free_Wifi' and log in to your bank.", isCorrect: false, explanation: "Public Wi-Fi is unencrypted. Hackers could intercept your traffic!" },
                    { text: "Use a VPN before connecting and logging in.", isCorrect: true, explanation: "Smart! A VPN encrypts your connection effectively." },
                    { text: "Ask the barista to securely log in for you.", isCorrect: false, explanation: "Never share credentials with anyone." }
                ]
            },
            {
                id: 4,
                title: "Ransomware Threat",
                scenario: "Your computer screen locks, and a message demands $500 in Bitcoin to decrypt your files.",
                choices: [
                    { text: "Pay the ransom immediately to get your files back.", isCorrect: false, explanation: "Paying doesn't guarantee file recovery and funds criminals." },
                    { text: "Disconnect the internet, format the drive, and restore from a backup.", isCorrect: true, explanation: "Excellent! Backups are the ultimate defense against ransomware." }
                ]
            },
            {
                id: 5,
                title: "Social Engineering",
                scenario: "Someone claiming to be from IT calls and asks for your 2FA code to fix an issue.",
                choices: [
                    { text: "Hang up and report the incident to the real IT department.", isCorrect: true, explanation: "Exactly. IT will never ask for your 2FA code." },
                    { text: "Read them the code quickly.", isCorrect: false, explanation: "They just bypassed your 2FA security!" }
                ]
            }
        ];
    }

    getLevel(id) {
        return this.levels.find(l => l.id === id);
    }

    get score() { return this.stateManager.getState().score; }
    get currentLevel() { return this.stateManager.getState().currentLevel; }
    get completedLevels() { return this.stateManager.getState().completedLevels; }

    handleChoice(isCorrect) {
        if (isCorrect) {
            this.stateManager.updateScore(10);
        } else {
            this.stateManager.updateScore(-5);
        }
        return isCorrect;
    }

    completeLevel(id) {
        const state = this.stateManager.getState();
        const newCompleted = [...state.completedLevels];
        let newCurrent = state.currentLevel;

        if (!newCompleted.includes(id)) {
            newCompleted.push(id);
        }
        if (newCurrent === id && newCurrent < this.levels.length) {
            newCurrent++;
        }
        
        this.stateManager.setState({
            completedLevels: newCompleted,
            currentLevel: newCurrent
        });
    }
}
