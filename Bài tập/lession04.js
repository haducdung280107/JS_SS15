const input4 = document.getElementById('emailInput');
const btn4 = document.getElementById('btnCheckEmail');
const result4 = document.getElementById('emailResult');

btn4.onclick = function() {
    const email = input4.value;
    const isValid = email.includes('@') && (email.endsWith('.com') || email.endsWith('.vn'));
    
    if (isValid) {
        result4.innerText = "email hợp lệ!";
        result4.style.color = "green";
    } else {
        result4.innerText = "email không hợp lệ!";
        result4.style.color = "red";
    }
};