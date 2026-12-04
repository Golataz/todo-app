// app.js – Startpunkt
//
// Verbindet die drei Teile: Logik (todos.js), Speicher (storage.js)
// und Darstellung (ui.js).

import { loadTodos, saveTodos } from './storage.js';
import { addTodo, toggleTodo, deleteTodo, filterTodos } from './todos.js';
import { renderTodos, renderFilters } from './ui.js';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const dueInput = document.getElementById('todo-due');
const list = document.getElementById('todo-list');
const count = document.getElementById('todo-count');
const filters = document.getElementById('filters');

// Der aktuelle Zustand der App:
let todos = [];        // alle Aufgaben (wird gespeichert)
let filter = 'all';    // gewählter Filter: 'all', 'open' oder 'done' (wird nicht gespeichert)

// Jede Änderung an den Aufgaben läuft hier durch: Zustand ersetzen, speichern, neu anzeigen
async function update(newTodos) {
  todos = newTodos;
  await saveTodos(todos);
  render();
}

function render() {
  renderFilters(filters, filter);
  renderTodos(list, count, todos, filterTodos(todos, filter), filter, {
    onToggle: id => update(toggleTodo(todos, id)),
    onDelete: id => update(deleteTodo(todos, id)),
  });
}

form.addEventListener('submit', event => {
  event.preventDefault(); // verhindert, dass die Seite neu lädt
  const title = input.value.trim();
  if (!title) return;
  // dueInput.value ist "" (leer) oder ein Datum wie "2026-12-24"
  update(addTodo(todos, title, dueInput.value));
  input.value = '';
  dueInput.value = '';
  input.focus();
});

// Ein einziger Klick-Beobachter für alle Filter-Knöpfe.
// closest('button') findet den angeklickten Knopf, data-filter verrät welcher.
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  filter = button.dataset.filter;
  render(); // nur neu anzeigen – an den Aufgaben selbst ändert sich nichts
});

// Beim Start: gespeicherte Aufgaben laden und anzeigen
todos = await loadTodos();
render();
