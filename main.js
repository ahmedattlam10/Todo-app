import "./style.css";

// DOM elements:-

// Theme switcher
const themeBtn = document.querySelector("#theme-btn");
const themeIcon = themeBtn.querySelector("img");

// Add todo form
const form = document.querySelector(".form");
const todoInput = document.querySelector("#todo-input");
const addTodoBtn = document.querySelector("#add-todo-btn");

// Todo list
const todosListEl = document.querySelector("#todos-list");
const todoItemTemplate = document.querySelector("template");

// Todo controls panel
const todoControlsPanelEl = document.querySelector("#todo-controls-panel");
const itemsCounterEl = document.querySelector("#items-counter");

// Filter controls
const filterInputs = Array.from(
  document.querySelectorAll("[name='FilterMethod']"),
);

// Clear completed
const clearCompletedBtn = document.querySelector("#clear-completed-btn");

// Drag and drop hint
const dragDropHintEl = document.querySelector("#drag-drop-hint");

// Application state:-
let todosArr = [];
let currentFilter = filterInputs.find((input) => input.checked)?.value ?? "All";

// Functions:-

function applyTheme(isLight) {
  themeBtn.ariaLabel = `Switch to ${isLight ? "dark" : "light"} mode`;
  themeIcon.src = `./images/icon-${isLight ? "moon" : "sun"}.svg`;
}

function addTodo(todoInputValue) {
  if (todoInputValue) {
    const todoInfo = {
      id: crypto.randomUUID(),
      text: todoInputValue,
      completed: false,
    };
    todosArr.push(todoInfo);
    return todoInfo;
  }
}

function renderTodo(todoInfoObject) {
  const todoItemClone = todoItemTemplate.content.cloneNode(true);
  const todoItemEl = todoItemClone.firstElementChild;
  const todoLabel = todoItemEl.querySelector("label");
  const todoCheckbox = todoItemEl.querySelector("input");
  const removeTodoBtn = todoItemEl.querySelector("button");

  todoLabel.textContent = todoInfoObject.text;
  todoLabel.htmlFor = todoInfoObject.id;
  todoCheckbox.id = todoInfoObject.id;
  todoCheckbox.checked = todoInfoObject.completed;
  removeTodoBtn.ariaLabel = `Remove ${todoInfoObject.text} from the todos list`;

  todosListEl.append(todoItemEl);

  todoCheckbox.addEventListener("change", () => {
    todoInfoObject.completed = todoCheckbox.checked;
    updateItemsCounter();

    if (currentFilter !== "All") {
      todoItemEl.remove();
    }
  });

  removeTodoBtn.addEventListener("click", () => {
    const todoIndex = todosArr.indexOf(todoInfoObject);

    if (todoIndex !== -1) {
      todosArr.splice(todoIndex, 1);
      todoItemEl.remove();
      updateItemsCounter();
      updateTodoListVisibility();
    }
  });
}

function renderFilteredTodos() {
  todosListEl.replaceChildren();

  for (let j = 0; j < todosArr.length; j++) {
    if (
      currentFilter === "All" ||
      (currentFilter === "Active" && !todosArr[j].completed) ||
      (currentFilter === "Completed" && todosArr[j].completed)
    ) {
      renderTodo(todosArr[j]);
    }
  }
}

function updateItemsCounter() {
  const remainingTodosCount = todosArr.filter(
    (todo) => todo.completed === false,
  ).length;

  itemsCounterEl.textContent = `${remainingTodosCount} item${remainingTodosCount === 1 ? "" : "s"} left`;
}

function updateTodoListVisibility() {
  const isVisible = todosArr.length > 0;

  todosListEl.hidden = !isVisible;
  todoControlsPanelEl.hidden = !isVisible;
  dragDropHintEl.hidden = !isVisible;
}

// Event listeners:-

themeBtn.addEventListener("click", () => {
  const isLight = !document.querySelector("html").classList.toggle("dark");
  applyTheme(isLight);
});

todoInput.addEventListener("input", () => {
  addTodoBtn.disabled = todoInput.value.trim() === "";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const todoInputValue = todoInput.value.trim();
  const todoInfoObject = addTodo(todoInputValue);

  if (todoInfoObject) {
    todoInput.value = "";
    addTodoBtn.disabled = true;

    if (currentFilter !== "Completed") renderTodo(todoInfoObject);

    updateItemsCounter();
    updateTodoListVisibility();
  }
});

for (let i = 0; i < filterInputs.length; i++) {
  filterInputs[i].addEventListener("change", () => {
    currentFilter = filterInputs[i].value;
    renderFilteredTodos();
  });
}

clearCompletedBtn.addEventListener("click", () => {
  todosArr = todosArr.filter((todo) => !todo.completed);

  renderFilteredTodos();
  updateTodoListVisibility();
});
