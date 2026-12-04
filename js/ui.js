// ui.js – Darstellung
//
// Baut aus einer Liste das HTML. Wenn der Nutzer etwas anklickt,
// ruft ui.js nur die übergebenen Funktionen (onToggle, onDelete) auf –
// was dann passiert, entscheidet app.js.

import { dueStatus } from './todos.js';
import { CATEGORIES, findCategory } from './categories.js';

// "2026-12-24" → "24.12.2026"
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}

// Füllt ein <select> mit einer ersten Option (z. B. "Alle Kategorien")
// und danach allen Kategorien aus categories.js
export function fillCategorySelect(selectEl, firstLabel, firstValue) {
  selectEl.append(new Option(firstLabel, firstValue));
  for (const category of CATEGORIES) {
    selectEl.append(new Option(category.label, category.id));
  }
}

// Zeichnet die ganze Liste neu.
// - allItems:     alle Einträge der Liste (für den Zähler)
// - visibleItems: nur die, die die Filter durchlassen (für die Anzeige)
// - emptyText:    was erscheint, wenn nichts zu sehen ist
// - countLabel:   z. B. "offen" oder "noch zu kaufen"
export function renderList(els, { allItems, visibleItems, emptyText, countLabel }, { onToggle, onDelete }) {
  els.list.innerHTML = ''; // alte Einträge entfernen

  if (visibleItems.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = emptyText;
    els.list.append(li);
  }

  for (const item of visibleItems) {
    els.list.append(createItemElement(item, onToggle, onDelete));
  }

  const open = allItems.filter(item => !item.done).length;
  els.count.textContent = `${open} von ${allItems.length} ${countLabel}`;

  // "Abgehakte entfernen" nur zeigen, wenn es etwas zu entfernen gibt
  els.clearDone.hidden = !allItems.some(item => item.done);
}

// Markiert in einer Knopfleiste den aktiven Knopf.
// attribute: welches data-Attribut verglichen wird, z. B. "filter" oder "list"
export function markActive(containerEl, attribute, value) {
  for (const button of containerEl.querySelectorAll('button')) {
    button.classList.toggle('active', button.dataset[attribute] === value);
  }
}

function createItemElement(item, onToggle, onDelete) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (item.done ? ' done' : '');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = item.done;
  checkbox.addEventListener('change', () => onToggle(item.id));

  // textContent statt innerHTML: so kann niemand über den Titel
  // fremden HTML-Code einschleusen.
  const title = document.createElement('span');
  title.className = 'todo-title';
  title.textContent = item.title;

  // Titel und Zusatzinfos (Kategorie, Datum) stecken in einem gemeinsamen Kasten.
  // So kann CSS die Infos auf schmalen Bildschirmen unter den Titel schieben.
  const content = document.createElement('div');
  content.className = 'todo-content';
  const meta = document.createElement('div');
  meta.className = 'todo-meta';
  content.append(title, meta);

  li.append(checkbox, content);

  // Kategorie nur anzeigen, wenn der Eintrag eine hat
  const category = findCategory(item.category);
  if (category) {
    const badge = document.createElement('span');
    badge.className = 'todo-category';
    badge.textContent = category.label;
    badge.style.setProperty('--cat-color', category.color);
    meta.append(badge);
  }

  // Datum nur anzeigen, wenn der Eintrag eines hat
  if (item.dueDate) {
    const status = dueStatus(item);
    const due = document.createElement('span');
    due.className = 'todo-due' + (status ? ' ' + status : '');
    if (status === 'today') due.textContent = 'Heute';
    else if (status === 'overdue') due.textContent = 'Überfällig · ' + formatDate(item.dueDate);
    else due.textContent = formatDate(item.dueDate);
    meta.append(due);
  }

  // Leeren Kasten entfernen, damit er keinen Platz belegt
  if (!meta.hasChildNodes()) meta.remove();

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';
  deleteBtn.title = 'Löschen';
  deleteBtn.addEventListener('click', () => onDelete(item.id));
  li.append(deleteBtn);

  return li;
}
