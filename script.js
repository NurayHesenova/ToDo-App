const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const clearBtn = document.getElementById("clear-btn");
const filterBtns = document.querySelectorAll(".filter-btn");
const themeBtn = document.getElementById("theme-btn");
const themeIcon = document.getElementById("theme-icon");

let todos = [
  { id: 1, text: "Complete online JavaScript course", done: true },
  { id: 2, text: "Jog around the park 3x", done: false },
  { id: 3, text: "10 minutes meditation", done: false },
  { id: 4, text: "Read for 1 hour", done: false },
  { id: 5, text: "Pick up groceries", done: false },
  { id: 6, text: "Complete Todo App on Frontend Mentor", done: false }
];

let filter = "all";

function showTodos() {
  list.innerHTML = "";

  const visible = todos.filter(item => {
    if (filter === "active") return !item.done;
    if (filter === "completed") return item.done;
    return true;
  });

  visible.forEach(item => {
    const li = document.createElement("li");
    li.className = item.done ? "todo-item completed" : "todo-item";

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "check-btn";
    if (item.done) {
      checkBtn.innerHTML = '<img src="icon-check.svg" alt="Done">';
    }

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = item.text;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.innerHTML = '<img src="icon-cross.svg" alt="Delete">';

    function toggleDone() {
      item.done = !item.done;
      showTodos();
    }

    checkBtn.addEventListener("click", toggleDone);
    span.addEventListener("click", toggleDone);
    delBtn.addEventListener("click", () => {
      todos = todos.filter(t => t.id !== item.id);
      showTodos();
    });

    li.append(checkBtn, span, delBtn);
    list.appendChild(li);
  });

  const left = todos.filter(item => !item.done).length;
  itemsLeft.textContent = `${left} items left`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ id: Date.now(), text, done: false });
  input.value = "";
  showTodos();
});

clearBtn.addEventListener("click", () => {
  todos = todos.filter(item => !item.done);
  showTodos();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => {
      b.classList.toggle("active", b.dataset.filter === filter);
    });
    showTodos();
  });
});

themeBtn.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeIcon.src = isLight ? "icon-moon.svg" : "icon-sun.svg";
});

showTodos();
