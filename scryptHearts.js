document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('heartsBackground');
    const heartCount = 50;
    const hearts = [];

    const BASE_SPEED = 0.02;      
    const SPEED_VARIATION = 0.03;
    const TIME_FACTOR = 0.05;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤';

        const size = 0.5 + Math.random() * 2;
        const rotate = Math.random() * 360;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const blur = 1 + Math.random() * 5;
        const opacity = 0.3 + Math.random() * 0.4;
        const color = `rgba(255, ${80 + Math.floor(Math.random()*70)}, 150, ${opacity})`;

        const speed = BASE_SPEED + Math.random() * SPEED_VARIATION;

        heart.style.left = left + '%';
        heart.style.top = top + '%';
        heart.style.filter = `blur(${blur}px)`;
        heart.style.color = color;
        heart.style.fontSize = '24px';
        heart.style.transform = `scale(${size}) rotate(${rotate}deg)`;

        container.appendChild(heart);

        hearts.push({
            element: heart,
            speed: speed,
            top: top,
            left: left
        });
    }

    let lastTimestamp = null;

    function fallAnimation(timestamp) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const delta = Math.min(100, timestamp - lastTimestamp);
        lastTimestamp = timestamp;

        hearts.forEach(h => {
            h.top += h.speed * delta * TIME_FACTOR;

            if (h.top > 100) {
                h.top = -10;
                h.left = Math.random() * 100;
                h.element.style.left = h.left + '%';
            }

            h.element.style.top = h.top + '%';
        });

        requestAnimationFrame(fallAnimation);
    }

    requestAnimationFrame(fallAnimation);
});