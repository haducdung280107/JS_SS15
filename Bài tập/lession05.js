const input5 = document.getElementById('todoInput');
const btn5 = document.getElementById('btnAddTodo');
const list5 = document.getElementById('todoList');

btn5.onclick = function() {
    const task = input5.value.trim();
    if (task === "") return;

    const li = document.createElement('li');
    li.style.display = "flex";
    li.style.justifyContent = "between";
    li.style.margin = "10px 0";
    
    li.innerHTML = `
        <span>${task}</span>
        <button class="deleteBtn" style="background: red; color: white; margin-left: auto;">X</button>
    `;

    li.querySelector('.deleteBtn').onclick = function() {
        if (confirm("Bạn có chắc chắn muốn xóa không?")) {
            li.remove();
        }
    };

    list5.appendChild(li);
    input5.value = "";
};