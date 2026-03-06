let currentProgress = 0;
const progressBar = document.getElementById('progress-bar');
const btnIncrease = document.getElementById('btn-increase');
const btnDecrease = document.getElementById('btn-decrease');

function updateProgress(value) {
    currentProgress += value;

    if (currentProgress > 100) currentProgress = 100;
    if (currentProgress < 0) currentProgress = 0;

    progressBar.style.width = currentProgress + '%';
}

btnIncrease.onclick = () => updateProgress(10);
btnDecrease.onclick = () => updateProgress(-10);