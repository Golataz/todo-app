// app.js – Startpunkt
//
// Verbindet die Teile: Logik (todos.js), Speicher (storage.js),
// Darstellung (ui.js) und Kategorien (categories.js).

import { loadList, saveList } from './storage.js';
import { addTodo, toggleTodo, deleteTodo, clearDone, filterTodos } from './todos.js';
import { renderList, markActive, fillCategorySelect } from './ui.js';

// Die Listen, die es gibt, und wie sie sich unterscheiden.
// Eine dritte Liste? Hier eintragen und in index.html einen Tab ergänzen.
const LISTS = {
  todos: {
    placeholder: 'Was ist zu tun?',
    emptyText: 'Noch keine Aufgaben – leg los!',
    countLabel: 'offen',
    withDetails: true, // Kategorie, Datum und Filter anzeigen
  },
  shopping: {
    placeholder: 'Was brauchst du?',
    emptyText: 'Die Einkaufsliste ist leer.',
    countLabel: 'noch zu kaufen',
    withDetails: false,
  },
};

// Alle HTML-Elemente, die wir brauchen, an einem Ort
const els = {
  tabs: document.getElementById('tabs'),
  form: document.getElementById('todo-form'),
  input: document.getElementById('todo-input'),
  formDetails: document.getElementById('form-details'),
  categoryInput: document.getElementById('todo-category'),
  dueInput: document.getElementById('todo-due'),
  filterBar: document.getElementById('filter-bar'),
  filters: document.getElementById('filters'),
  categoryFilter: document.getElementById('category-filter'),
  list: document.getElementById('todo-list'),
  count: document.getElementById('todo-count'),
  clearDone: document.getElementById('clear-done'),
};

// Der aktuelle Zustand der App
const state = {
  lists: { todos: [], shopping: [] }, // die Einträge jeder Liste (wird gespeichert)
  activeList: 'todos',                // welcher Tab offen ist
  status: 'all',                      // Filter: 'all', 'open' oder 'done'
  category: 'all',                    // Filter: 'all' oder eine Kategorie-id
};

// Kurzschreibweise für die gerade offene Liste
const currentItems = () => state.lists[state.activeList];
const currentConfig = () => LISTS[state.activeList];

// Jede Änderung an Einträgen läuft hier durch: ersetzen, speichern, neu anzeigen
async function update(newItems) {
  state.lists[state.activeList] = newItems;
  await saveList(state.activeList, newItems);
  render();
}

function render() {
  const config = currentConfig();
  const items = currentItems();

  // Tabs und Filter-Knöpfe markieren
  markActive(els.tabs, 'list', state.activeList);
  markActive(els.filters, 'filter', state.status);

  // Formular und Filter an die Liste anpassen
  els.input.placeholder = config.placeholder;
  els.formDetails.hidden = !config.withDetails;
  els.filterBar.hidden = !config.withDetails;

  // Nur bei Listen mit Details wird gefiltert
  const visibleItems = config.withDetails
    ? filterTodos(items, { status: state.status, category: state.category })
    : items;

  renderList(els, {
    allItems: items,
    visibleItems,
    // Liste leer → Standardtext; nur durch Filter leer → Hinweis auf den Filter
    emptyText: items.length === 0 ? config.emptyText : 'Nichts gefunden für diesen Filter.',
    countLabel: config.countLabel,
  }, {
    onToggle: id => update(toggleTodo(currentItems(), id)),
    onDelete: id => update(deleteTodo(currentItems(), id)),
  });
}

// --- Ereignisse ---

els.form.addEventListener('submit', event => {
  event.preventDefault(); // verhindert, dass die Seite neu lädt
  const title = els.input.value.trim();
  if (!title) return;

  // Datum und Kategorie nur bei Aufgaben mitgeben
  const details = currentConfig().withDetails
    ? { dueDate: els.dueInput.value, category: els.categoryInput.value }
    : {};

  update(addTodo(currentItems(), title, details));
  els.input.value = '';
  els.dueInput.value = '';
  // Die Kategorie bleibt bewusst stehen – oft legt man mehrere Aufgaben
  // derselben Kategorie hintereinander an.
  els.input.focus();
});

// Tab wechseln
els.tabs.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  state.activeList = button.dataset.list;
  render();
  els.input.focus();
});

// Status-Filter (ein Beobachter für alle Knöpfe)
els.filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  state.status = button.dataset.filter;
  render(); // nur neu anzeigen – an den Einträgen selbst ändert sich nichts
});

// Kategorie-Filter
els.categoryFilter.addEventListener('change', () => {
  state.category = els.categoryFilter.value;
  render();
});

els.clearDone.addEventListener('click', () => {
  update(clearDone(currentItems()));
});

// --- Start ---

// Auswahlfelder mit den Kategorien füllen
fillCategorySelect(els.categoryInput, 'Keine Kategorie', '');
fillCategorySelect(els.categoryFilter, 'Alle Kategorien', 'all');

// Beide Listen laden und anzeigen.
// Die Aufgaben liegen weiter unter "todos" – deine bisherigen bleiben also erhalten.
state.lists.todos = await loadList('todos');
state.lists.shopping = await loadList('shopping');
render();
