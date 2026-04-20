// ===== INIT =====
console.log("To-Do App Loaded");

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// ===== LOAD FROM LOCALSTORAGE =====
let tasks = [];

const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
    tasks = JSON.parse(savedTasks);
}

// ===== SAVE FUNCTION =====
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===== RENDER FUNCTION =====
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Custom checkbox
        const label = document.createElement("label");
        label.classList.add("custom-checkbox");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.index = index;

        const line = document.createElement("div");
        line.classList.add("line");

        const indicator = document.createElement("div");
        indicator.classList.add("line", "line-indicator");

        label.appendChild(checkbox);
        label.appendChild(line);
        label.appendChild(indicator);

        // Task text
        const span = document.createElement("span");
        span.textContent = task.text;

        // Completed style
        if (task.completed) {
            li.classList.add("completed");
        }

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑️";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.dataset.index = index;

        const editBtn = document.createElement("button");
        editBtn.innerHTML = "✏️";
        editBtn.classList.add("edit-btn");
        editBtn.dataset.index = index;

        // Append
        li.appendChild(label);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        

        taskList.appendChild(li);
    });

    updateCounter(); // 🔥 IMPORTANT LINE
}

// ===== ADD TASK =====
function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();   // 🔥 SAVE
    taskInput.value = "";
    renderTasks();
}

function updateCounter() {
    const remaining = tasks.filter(task => !task.completed).length;
    const counter = document.getElementById("taskCounter");

    if (counter) {
        counter.textContent = `${remaining} task${remaining !== 1 ? "s" : ""} left`;
    }
}

// ===== EVENT DELEGATION =====
taskList.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    // DELETE
    if (e.target.classList.contains("delete-btn")) {
        tasks.splice(index, 1);
        saveTasks();   // 🔥 SAVE
        renderTasks();
    }

    // CHECKBOX
    if (e.target.type === "checkbox") {
        tasks[index].completed = e.target.checked;
        saveTasks();   // 🔥 SAVE
        renderTasks();
    }

    if (e.target.classList.contains("edit-btn")) {
        const newText = prompt("Edit your task:", tasks[index].text);

        if (newText !== null && newText.trim() !== "") {
            tasks[index].text = newText.trim();
            saveTasks();
            renderTasks();
        }
    }
});

// ===== EVENTS =====
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// ===== INITIAL RENDER =====
renderTasks();