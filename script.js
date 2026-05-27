const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Get tasks from localStorage or empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Show saved tasks when page loads
renderTasks();

// Add Task
addBtn.addEventListener("click", addTask);

// Also allow Enter key
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(task);

  // SAVE TO LOCAL STORAGE
  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks();

  taskInput.value = "";
}

// Display Tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>

      <div class="task-buttons">
        <button class="complete-btn">
          ${task.completed ? "Undo" : "Done"}
        </button>

        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Complete Task
    li.querySelector(".complete-btn").addEventListener("click", () => {
      task.completed = !task.completed;

      localStorage.setItem("tasks", JSON.stringify(tasks));

      renderTasks();
    });

    // Delete Task
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);

      localStorage.setItem("tasks", JSON.stringify(tasks));

      renderTasks();
    });

    taskList.appendChild(li);
  });
}