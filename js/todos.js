// todos.js – Logik der Aufgaben
//
// Diese Funktionen verändern die Liste, wissen aber nichts über
// HTML (das macht ui.js) oder das Speichern (das macht storage.js).
// Sie geben immer eine NEUE Liste zurück, statt die alte zu verändern –
// das macht Fehler leichter auffindbar.

// Eine Aufgabe sieht so aus. Später kommen hier Felder dazu,
// z. B. category, dueDate oder userId.
// dueDate ist ein Text im Format "2026-12-24" oder null (kein Datum).
export function createTodo(title, dueDate = null) {
  return {
    id: crypto.randomUUID(), // eindeutige ID, damit wir Aufgaben wiederfinden
    title: title.trim(),
    done: false,
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
  };
}

export function addTodo(todos, title, dueDate) {
  return [...todos, createTodo(title, dueDate)];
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

// Heutiges Datum als "JJJJ-MM-TT", passend zum Format von dueDate.
// padStart macht aus 5 → "05", damit der Text immer gleich lang ist.
export function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Monate zählen ab 0!
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// Gibt an, wie dringend eine Aufgabe ist: 'overdue', 'today' oder null.
// Trick: Bei "JJJJ-MM-TT" kann man Texte direkt mit < vergleichen,
// weil die größte Einheit (Jahr) vorne steht.
export function dueStatus(todo, today = todayString()) {
  if (!todo.dueDate || todo.done) return null; // Erledigtes ist nie überfällig
  if (todo.dueDate < today) return 'overdue';
  if (todo.dueDate === today) return 'today';
  return null;
}
