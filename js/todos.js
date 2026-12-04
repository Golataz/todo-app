// todos.js – Logik der Aufgaben
//
// Diese Funktionen verändern die Liste, wissen aber nichts über
// HTML (das macht ui.js) oder das Speichern (das macht storage.js).
// Sie geben immer eine NEUE Liste zurück, statt die alte zu verändern –
// das macht Fehler leichter auffindbar.

// Eine Aufgabe sieht so aus. Später kommen hier Felder dazu,
// z. B. category, dueDate oder userId.
export function createTodo(title) {
  return {
    id: crypto.randomUUID(), // eindeutige ID, damit wir Aufgaben wiederfinden
    title: title.trim(),
    done: false,
    createdAt: new Date().toISOString(),
  };
}

export function addTodo(todos, title) {
  return [...todos, createTodo(title)];
}

export function toggleTodo(todos, id) {
  return todos.map(todo =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

export function deleteTodo(todos, id) {
  return todos.filter(todo => todo.id !== id);
}

// Gibt nur die Aufgaben zurück, die zum Filter passen.
// Die gespeicherte Liste bleibt dabei unverändert – wir blenden nur aus.
// Später kann hier z. B. ein Filter nach Kategorie dazukommen.
export function filterTodos(todos, filter) {
  if (filter === 'open') return todos.filter(todo => !todo.done);
  if (filter === 'done') return todos.filter(todo => todo.done);
  return todos; // 'all'
}
