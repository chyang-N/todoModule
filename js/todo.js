// js/todo.js
import { loadFromStorage, saveToStorage } from "./storage.js";

let todos = [];

export function initTodos() {
  todos = loadFromStorage();
}

export function getTodos() {
  return todos;
}

export function addTodo(text) {
  todos.push({
    id: Date.now(),
    text,
    done: false
  });
  saveToStorage(todos);
}

export function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveToStorage(todos);
  }
}

export function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveToStorage(todos);
}
