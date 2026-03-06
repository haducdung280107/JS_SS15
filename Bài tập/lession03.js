const input3 = document.getElementById('subjectInput');
const btn3 = document.getElementById('btnAddSubject');
const list3 = document.getElementById('subjectList');

btn3.onclick = function() {
    const val = input3.value.trim();
    if (val === "") {
        alert("tên môn học không được để trống!");
    } else {
        const li = document.createElement('li');
        li.innerText = val;
        list3.appendChild(li);
        input3.value = "";
    }
};