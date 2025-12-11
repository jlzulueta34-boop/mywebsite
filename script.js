window.onload = loadTasks;

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") return;

    createTask(text);
    saveTask(text);

    input.value = "";
}

function createTask(text) {
    let list = document.getElementById("taskList");

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">
            <div class="circle"></div> ${text}
        </span>
        <button class="delete-btn" onclick="deleteTask(this)">🗑</button>
    `;

    list.appendChild(li);
}

function toggleTask(span) {
    span.classList.toggle("done-text");
}

function deleteTask(btn) {
    let li = btn.parentElement;
    let text = li.innerText.replace("🗑", "").trim();

    removeTask(text);
    li.remove();
}

// -------- Local Storage --------
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(t => createTask(t));
}

function removeTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(item => item !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
