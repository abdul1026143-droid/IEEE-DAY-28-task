
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");


let tasks = [];

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("myTasks");

    if (savedTasks !== null) {
        try {
            tasks = JSON.parse(savedTasks);

            if (!Array.isArray(tasks)) {
                tasks = [];
            }
        } catch (error) {
            tasks = [];
        }
    } else {
        tasks = [];
    }

    renderTasks();
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.dataset.id = task.id;
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.id = task.id;
        deleteButton.dataset.action = "delete";

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    taskCount.textContent = tasks.length + " tasks";
}

 
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

taskList.addEventListener("change", function(event) {

    if (event.target.type === "checkbox") {

        const taskId = Number(event.target.dataset.id);

        const task = tasks.find(function(item) {
            return item.id === taskId;
        });

        if (task) {
            task.completed = event.target.checked;
        }

        saveTasks();
        renderTasks();
    }
});

taskList.addEventListener("click", function(event) {

    const button = event.target;

    const action = button.dataset.action;
    const taskId = Number(button.dataset.id);

    if (action === "delete") {

        tasks = tasks.filter(function(task) {
            return task.id !== taskId;
        });

        saveTasks();
        renderTasks();
    }

    if (action === "edit") {

        const task = tasks.find(function(item) {
            return item.id === taskId;
        });

        if (task) {

            const newText = prompt(
                "Edit your task:",
                task.text
            );

            if (newText !== null && newText.trim() !== "") {

                task.text = newText.trim();

                saveTasks();
                renderTasks();
            }
        }
    }
});

loadTasks();
