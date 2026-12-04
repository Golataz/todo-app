// storage.js – Speicher-Schicht
//
// Nur diese Datei weiß, WO die Aufgaben gespeichert werden.
// Heute: localStorage im Browser.
// Später: Hier tauschen wir localStorage gegen Anfragen an einen Server
// (z. B. fetch('/api/todos')) aus – der Rest der App bleibt gleich.
//
// Die Funktionen sind "async", obwohl localStorage sofort antwortet.
// So müssen wir beim Umstieg auf eine Datenbank den übrigen Code nicht ändern.

const STORAGE_KEY = 'todos';

export async function loadTodos() {
  const json = localStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
