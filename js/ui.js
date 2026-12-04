// ui.js – Darstellung
//
// Baut aus der Aufgabenliste das HTML. Wenn der Nutzer etwas anklickt,
// ruft ui.js nur die übergebenen Funktionen (onToggle, onDelete) auf –
// was dann passiert, entscheidet app.js.

import { dueStatus } from './todos.js';

// "2026-12-24" → "24.12.2026"
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}

// Text, der erscheint, wenn im gewählten Filter nichts zu sehen ist
const EMPTY_TEXT = {
  all: 'Noch keine Aufgaben – leg los!',
  open: 'Alles erledigt 🎉',
  done: 'Noch nichts erledigt.',
};

// allTodos: die ganze Liste (für den Zähler)
// visibleTodos: nur die, die der Filter durchlässt (für die Anzeige)
export function renderTodos(listEl, countEl, allTodos, visibleTodos, filter, { onToggle, onDelete }) {
  listEl.innerHTML = ''; // alte Einträge entfernen

  if (visibleTodos.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = EMPTY_TEXT[filter];
    listEl.append(li);
  }

  for (const todo of visibleTodos) {
    listEl.append(createTodoElement(todo, onToggle, onDelete));
  }

  const open = allTodos.filter(t => !t.done).length;
  countEl.textContent = `${open} von ${allTodos.length} offen`;
}

// Markiert den Knopf des aktiven Filters
export function renderFilters(filtersEl, filter) {
  for (const button of filtersEl.querySelectorAll('button')) {
    button.classList.toggle('active', button.dataset.filter === filter);
  }
}

function createTodoElement(todo, onToggle, onDelete) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (todo.done ? ' done' : '');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.done;
  checkbox.addEventListener('change', () => onToggle(todo.id));

  // textContent statt innerHTML: so kann niemand über den Titel
  // fremden HTML-Code einschleusen.
  const title = document.createElement('span');
  title.className = 'todo-title';
  title.textContent = todo.title;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';
  deleteBtn.title = 'Löschen';
  deleteBtn.addEventListener('click', () => onDelete(todo.id));

  li.append(checkbox, title);

  // Datum nur anzeigen, wenn die Aufgabe eines hat
  if (todo.dueDate) {
    const status = dueStatus(todo);
    const due = document.createElement('span');
    due.className = 'todo-due' + (status ? ' ' + status : '');
    if (status === 'today') due.textContent = 'Heute';
    else if (status === 'overdue') due.textContent = 'Überfällig · ' + formatDate(todo.dueDate);
    else due.textContent = formatDate(todo.dueDate);
    li.append(due);
  }

  li.append(deleteBtn);
  return li;
}
