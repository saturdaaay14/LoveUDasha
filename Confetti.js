function simpleConfetti() {
    const colors = ['#ff3366', '#ff6699', '#ff99cc', '#ffccdd', '#ff9999'];
    const particleCount = 120;
    const container = document.body;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = Math.random() * 8 + 4 + 'px';
        particle.style.height = Math.random() * 8 + 4 + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = '-20px';
        particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.opacity = '1';
        particle.style.transition = 'all 1.5s ease-out';
        container.appendChild(particle);

        const destinationX = parseFloat(particle.style.left) + (Math.random() - 0.5) * 200;
        const destinationY = window.innerHeight + Math.random() * 200;

        let start = null;
        const startX = parseFloat(particle.style.left);
        const startY = -20;
        const deltaX = destinationX - startX;
        const deltaY = destinationY - startY;
        const duration = 1500;

        function step(timestamp) {
            if (!start) start = timestamp;
            const elapsed = timestamp - start;
            const t = Math.min(1, elapsed / duration);
            const easeOut = 1 - Math.pow(1 - t, 2);
            particle.style.left = startX + deltaX * easeOut + 'px';
            particle.style.top = startY + deltaY * easeOut + 'px';
            particle.style.opacity = 1 - t;
            if (t < 1) {
                requestAnimationFrame(step);
            } else {
                particle.remove();
            }
        }
        requestAnimationFrame(step);
    }
}

window.addEventListener('load', simpleConfetti);