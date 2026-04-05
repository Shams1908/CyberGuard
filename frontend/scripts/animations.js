// animations.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Transition
    document.body.classList.add('fade-in');

    // 2. Cursor Glow
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth follow
    function animGlow() {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        glow.style.left = `${glowX}px`;
        glow.style.top = `${glowY}px`;
        requestAnimationFrame(animGlow);
    }
    animGlow();

    // Interaction pulse
    document.addEventListener('mousedown', () => {
        glow.style.width = '250px';
        glow.style.height = '250px';
    });
    document.addEventListener('mouseup', () => {
        glow.style.width = '300px';
        glow.style.height = '300px';
    });

    // 3. Button Ripple
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn || btn.disabled) return;

        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        
        ripple.style.left = `${e.clientX - rect.left - size/2}px`;
        ripple.style.top = `${e.clientY - rect.top - size/2}px`;
        ripple.className = 'ripple';
        
        btn.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600); // match animation duration
    });
});
