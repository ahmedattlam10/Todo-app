import "./style.css";

// Dom elements:-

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

// Todo conrols panel
const todoControlsPanelEl = document.querySelector("#todo-controls-panel");
const itemsCounterEl = document.querySelector("#items-counter");

// Drag and drop hint
const dragDropHintEl = document.querySelector("#drag-drop-hint");

// Application state:-
const todosArr = [];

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
  const todoCheckBox = todoItemEl.querySelector("input");

  todoLabel.textContent = todoInfoObject.text;
  todoLabel.htmlFor = todoInfoObject.id;
  todoCheckBox.id = todoInfoObject.id;
  todoCheckBox.checked = todoInfoObject.completed;
  todoItemEl.querySelector("button").ariaLabel =
    `Remove ${todoInfoObject.text} from the todos list`;

  todosListEl.append(todoItemEl);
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

    renderTodo(todoInfoObject);

    updateItemsCounter();
    updateTodoListVisibility();
  }
});
