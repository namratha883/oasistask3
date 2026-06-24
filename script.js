let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.unshift({
        id: Date.now(),
        text: text,
        completed: false,
        created: new Date().toLocaleString()
    });

    input.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    if (!task) return;

    document.getElementById("taskInput").value = task.text;

    tasks = tasks.filter(t => t.id !== id);

    saveTasks();
    renderTasks();

    document.getElementById("taskInput").focus();
}

function renderTasks() {

    const pending = document.getElementById("pendingTasks");
    const completed = document.getElementById("completedTasks");

    pending.innerHTML = "";
    completed.innerHTML = "";

    let pendingCount = 0;
    let completedCount = 0;

    tasks.forEach(task => {

        const div = document.createElement("div");

        div.className = "task";

        div.innerHTML = `
            <div class="task-title ${task.completed ? 'completed' : ''}">
                ${task.text}
            </div>

            <div class="task-time">
                Added: ${task.created}
            </div>

            <div class="actions">

                <button class="btn ${task.completed ? 'undo' : 'complete'}"
                    onclick="toggleTask(${task.id})">
                    ${task.completed ? 'Undo' : 'Complete'}
                </button>

                <button class="btn edit"
                    onclick="editTask(${task.id})">
                    ✏ Edit
                </button>

                <button class="btn delete"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;

        if(task.completed){
            completed.appendChild(div);
            completedCount++;
        }else{
            pending.appendChild(div);
            pendingCount++;
        }

    });

    document.getElementById("total").innerText = tasks.length;
    document.getElementById("pendingCount").innerText = pendingCount;
    document.getElementById("completedCount").innerText = completedCount;
}

document.getElementById("taskInput")
.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

renderTasks();