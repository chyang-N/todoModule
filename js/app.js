// js/app.js
import { initTodos, addTodo } from "./todo.js";
import { renderTodoList } from "./ui.js";

const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const list = document.querySelector("#todo-list");

// 初始化
initTodos();
renderTodoList(list);

// 事件
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  addTodo(text);
  input.value = "";
  renderTodoList(list);
});

