// todos.js – Logik der Einträge
//
// Diese Funktionen verändern eine Liste, wissen aber nichts über
// HTML (das macht ui.js) oder das Speichern (das macht storage.js).
// Sie geben immer eine NEUE Liste zurück, statt die alte zu verändern –
// das macht Fehler leichter auffindbar.
//
// Sie funktionieren für jede Liste: Aufgaben UND Einkaufsliste.
// Ein Einkaufs-Eintrag ist einfach ein Eintrag ohne Datum und Kategorie.

// So sieht ein Eintrag aus:
// - dueDate:  Text im Format "2026-12-24" oder null (kein Datum)
// - category: id aus categories.js oder null (keine Kategorie)
// Später kommt hier z. B. userId dazu.
export function createTodo(title, { dueDate = null, category = null } = {}) {
  return {
    id: crypto.randomUUID(), // eindeutige ID, damit wir Einträge wiederfinden
    title: title.trim(),
    done: false,
    dueDate: dueDate || null,     // "" (leeres Feld) wird zu null
    category: category || null,
    createdAt: new Date().toISOString(),
  };
}

export function addTodo(todos, title, details) {
  return [...todos, createTodo(title, details)];
}

export function toggleTodo(todos, id) {
  return todos.map(todo =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

export function deleteTodo(todos, id) {
  return todos.filter(todo => todo.id !== id);
}

// Entfernt alle abgehakten Einträge auf einmal (z. B. nach dem Einkaufen)
export function clearDone(todos) {
  return todos.filter(todo => !todo.done);
}

// Gibt nur die Einträge zurück, die zu BEIDEN Filtern passen.
// - status:   'all', 'open' oder 'done'
// - category: 'all' oder eine Kategorie-id
// Die gespeicherte Liste bleibt dabei unverändert – wir blenden nur aus.
export function filterTodos(todos, { status = 'all', category = 'all' } = {}) {
  return todos.filter(todo => {
    if (status === 'open' && todo.done) return false;
    if (status === 'done' && !todo.done) return false;
    if (category !== 'all' && todo.category !== category) return false;
    return true;
  });
}

// Heutiges Datum als "JJJJ-MM-TT", passend zum Format von dueDate.
// padStart macht aus 5 → "05", damit der Text immer gleich lang ist.
export function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Monate zählen ab 0!
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// Gibt an, wie dringend ein Eintrag ist: 'overdue', 'today' oder null.
// Trick: Bei "JJJJ-MM-TT" kann man Texte direkt mit < vergleichen,
// weil die größte Einheit (Jahr) vorne steht.
export function dueStatus(todo, today = todayString()) {
  if (!todo.dueDate || todo.done) return null; // Erledigtes ist nie überfällig
  if (todo.dueDate < today) return 'overdue';
  if (todo.dueDate === today) return 'today';
  return null;
}
