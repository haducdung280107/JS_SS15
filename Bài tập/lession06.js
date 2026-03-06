function changeFontSize(step) {
    const textElement = document.getElementById('text-content');
    let currentSize = parseFloat(window.getComputedStyle(textElement).fontSize);
    let newSize = currentSize + step;

    if (newSize > 10 && newSize < 100) {
        textElement.style.fontSize = newSize + 'px';
    }
}
document.querySelectorAll('button').forEach((btn, index) => {
    btn.onclick = () => changeFontSize(index === 0 ? 2 : -2);
});