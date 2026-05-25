const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div class="task-buttons">

                <button class="complete-btn" data-index="${index}">
                    ✓
                </button>

                <button class="edit-btn" data-index="${index}">
                    Edit
                </button>

                <button class="delete-btn" data-index="${index}">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text,
        completed: false
    });

    taskInput.value = "";

    displayTasks();
});

taskList.addEventListener("click", (event) => {

    const index = event.target.dataset.index;


    if (event.target.classList.contains("complete-btn")) {

        tasks[index].completed = !tasks[index].completed;

        displayTasks();
    }

    if (event.target.classList.contains("delete-btn")) {

        tasks.splice(index, 1);

        displayTasks();
    }

    if (event.target.classList.contains("edit-btn")) {

        const newText = prompt(
            "Edit task:",
            tasks[index].text
        );

        if (newText !== null) {

            tasks[index].text = newText;

            displayTasks();
        }
    }
});


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        displayTasks();
    });
});


displayTasks();