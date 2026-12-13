const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');
const iconSun = document.getElementById('icon-sun');
const iconMoon = document.getElementById('icon-moon');

let todos = JSON.parse(localStorage.getItem('todos')) || [
  { id: 1, text: 'Complete online JavaScript course', completed: true },
  { id: 2, text: 'Jog around the park 3x', completed: false },
  { id: 3, text: '10 minutes meditation', completed: false },
  { id: 4, text: 'Read for 1 hour', completed: false },
  { id: 5, text: 'Pick up groceries', completed: false },
  { id: 6, text: 'Complete Todo App on Frontend Mentor', completed: false }
];

let currentFilter = 'all';

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = '';

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  filteredTodos.forEach(todo => {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    
    li.innerHTML = `
      <div class="todo-left">
        <button class="check-btn">
          ${todo.completed ? '<svg xmlns="http://w3.org" width="11" height="9"><path fill="none" stroke="#FFF" stroke-width="2" d="M1 4.304L3.696 7l6-6"/></svg>' : ''}
        </button>
        <span class="todo-text">${todo.text}</span>
      </div>
      <button class="delete-btn" title="Sil">✕</button>
    `;

    
    li.querySelector('.todo-left').addEventListener('click', () => {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    });

  
    li.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      todos = todos.filter(t => t.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    todoList.appendChild(li);
  });

  const activeCount = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${activeCount} tapşırıq qalıb`;
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text) {
    todos.push({
      id: Date.now(),
      text: text,
      completed: false
    });
    todoInput.value = '';
    saveTodos();
    renderTodos();
  }
});
clearCompletedBtn.addEventListener('click', () => {
  todos = todos.filter(t => !t.completed);
  saveTodos();
  renderTodos();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    document.querySelectorAll(`[data-filter="${btn.dataset.filter}"]`)
      .forEach(el => el.classList.add('active'));
    
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  iconSun.classList.toggle('hidden');
  iconMoon.classList.toggle('hidden');
});

renderTodos();
