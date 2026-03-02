const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const storageStatus = document.querySelector('#storageStatus');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
updateUI();

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
    }

    tasks.push(newTask);
    saveAndRefresh();
    taskInput.value = "";
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('todo_list', JSON.stringify(tasks));
    updateUI();
}

function updateUI() {
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
    });

    storageStatus.textContent = tasks.length > 0
    ? `В памяти ${tasks.length} задачи.`
    : "пусто.";
}

function clearStorage() {
    if (confirm("Вы уверены, что хотите очистить все задачи?")) {
        localStorage.clear();
        tasks = [];
        updateUI();
    }
}