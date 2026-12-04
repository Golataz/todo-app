// storage.js – Speicher-Schicht
//
// Nur diese Datei weiß, WO die Listen gespeichert werden.
// Heute: localStorage im Browser – jede Liste unter ihrem eigenen Namen
// ("todos" für Aufgaben, "shopping" für die Einkaufsliste).
// Später: Hier tauschen wir localStorage gegen Anfragen an einen Server
// (z. B. fetch('/api/lists/shopping')) aus – der Rest der App bleibt gleich.
//
// Die Funktionen sind "async", obwohl localStorage sofort antwortet.
// So müssen wir beim Umstieg auf eine Datenbank den übrigen Code nicht ändern.

export async function loadList(name) {
  const json = localStorage.getItem(name);
  return json ? JSON.parse(json) : [];
}

export async function saveList(name, items) {
  localStorage.setItem(name, JSON.stringify(items));
}
