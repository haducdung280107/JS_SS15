const btn2 = document.getElementById('btnCounter');
const display2 = document.getElementById('countText');
let count = 0;

btn2.onclick = function() {
    count++;
    display2.innerText = count;
};