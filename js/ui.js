// js/ui.js
import { toggleTodo, deleteTodo, getTodos } from "./todo.js";

export function renderTodoList(listElement) {
  const todos = getTodos();
  listElement.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.addEventListener("click", () => {
      toggleTodo(todo.id);
      renderTodoList(listElement);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTodo(todo.id);
      renderTodoList(listElement);
    });

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    listElement.appendChild(li);
  });
}
