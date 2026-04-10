const panel = document.getElementById('panel');
const fullscreenOverlay = document.getElementById('fullscreenMessage');

function getIntialHTML() {
    return `
        <h2 class="question">Ду ю лав ми? <3 </h2>
        <div class="buttons">
            <button class="btn" data-action="yes">Разумеется💕</button>
            <button class="btn" data-action="no">Чо?👀</button>
        </div>
    `;
}

function getFirstStageHTML() {
    return `
        <p class="result-text">Я тебя тоже люблю, золотце)))💖 Но мы это уже проходили и кое что я сюда добавил))</p>
        <div style="text-align: center; margin-top: 20px;">
            <button class="btn" data-action="next">Чооооо???</button>
        </div>
    `;
}

function getSecondStageHTML() {
    return `
        <div style="margin-bottom: 20px;">
            <video controls autoplay loop muted style="width: 100%; max-width: 400px; border-radius: 20px;">
                <source src="images/@otryadyputina=ca73fc.mp4" type="video/mp4">
                Твой браузер не поддерживает видео.
            </video>
        </div>
        <p class="result-text">Это все я приготовил специально для тебя!</p>
        <div style="text-align: center; margin-top: 20px;">
            <button class="btn" data-action="go-to-album">📸 Перейти в фотоальбом</button>
        </div>
    `;
}

function showFullscreenMessage(callback) {
    if (!fullscreenOverlay) return;
    const congratsText = document.getElementById('congratsText');
    if (congratsText) {
        congratsText.innerHTML = '🎉 С днём рождения, моя радость! 🎉<br>💖 Я тебя очень сильно люблю 💖';
    }
    fullscreenOverlay.style.display = 'flex';
    setTimeout(() => {
        fullscreenOverlay.classList.add('active');
    }, 10);
    setTimeout(() => {
        fullscreenOverlay.classList.remove('active');
        setTimeout(() => {
            fullscreenOverlay.style.display = 'none';
            if (callback) callback();
        }, 600);
    }, 3000);
}

document.addEventListener('click', function(event) {

    const button = event.target.closest('[data-action]');
    if (!button) return;

    const action = button.getAttribute('data-action');

    if (action === 'yes') {
        panel.innerHTML = getFirstStageHTML();
    }
    else if (action === 'next') {
        showFullscreenMessage(() => {
            panel.innerHTML = getSecondStageHTML();
        });
    }
    else if (action === 'go-to-album') {
        window.location.href = 'photo-album.html';
    }
    else if (action === 'no') {
        panel.innerHTML = `
            <p class="no-message">Ты меня любишь???</p>
            <div style="text-align: center;">
                <button class="btn btn-back" data-action="back">Назад</button>
            </div>
        `;
    }
    else if (action === 'back') {
        panel.innerHTML = getIntialHTML();
    }
});
