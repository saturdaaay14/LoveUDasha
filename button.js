function getNoButton() {
    return document.querySelector('[data-action="no"]');
}

let rafId = null;
let targetTranslateX = 0, targetTranslateY = 0;
let currentTranslateX = 0, currentTranslateY = 0;
const MAX_OFFSET = 30;
const SMOOTHING = 1;

function smoothMove() {
    currentTranslateX += (targetTranslateX - currentTranslateX) * SMOOTHING;
    currentTranslateY += (targetTranslateY - currentTranslateY) * SMOOTHING;

    const btn = getNoButton();
    if (btn) {
        btn.style.transform = `translate(${currentTranslateX}px, ${currentTranslateY}px)`;
    }

    if (Math.abs(targetTranslateX - currentTranslateX) > 0.1 || Math.abs(targetTranslateY - currentTranslateY) > 0.1) {
        rafId = requestAnimationFrame(smoothMove);
    } else {
        rafId = null;
    }
}

document.addEventListener('mousemove', (e) => {
    const btn = getNoButton();
    if (!btn) return;

    const rect = btn.getBoundingClientRect();

    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - btnCenterX;
    const dy = e.clientY - btnCenterY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 100) {
        const angle = Math.atan2(dy, dx)

        const force = Math.min(1, (100 - distance) / 80);
        const offsetX = -Math.cos(angle) * MAX_OFFSET * force;
        const offsetY = -Math.sin(angle) * MAX_OFFSET * force;

        targetTranslateX = offsetX;
        targetTranslateY = offsetY;
    } else {
        targetTranslateX = 0;
        targetTranslateY = 0;
    }

    if (!rafId) {
        rafId = requestAnimationFrame(smoothMove);
    }
});