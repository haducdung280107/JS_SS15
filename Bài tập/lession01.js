const btn1 = document.getElementById('btnChangeColor');
const box1 = document.getElementById('box');

btn1.onclick = function() {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    box1.style.backgroundColor = randomColor;
};