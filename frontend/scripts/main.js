import { GameEngine } from './core/gameEngine.js';
import { Renderer } from './ui/renderer.js';

document.addEventListener('DOMContentLoaded', () => {
    const engine = new GameEngine();
    const renderer = new Renderer(engine);
    renderer.init();
});
