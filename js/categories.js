// categories.js – die verfügbaren Kategorien
//
// Hier an EINER Stelle festgelegt. Neue Kategorie? Einfach eine Zeile ergänzen.
// - id:    wird bei der Aufgabe gespeichert (nie ändern, sonst passen alte Aufgaben nicht mehr)
// - label: der Text, den man sieht (darf man jederzeit ändern)
// - color: Farbe des Etiketts
//
// Später, mit Login und Datenbank, könnte jeder Nutzer eigene Kategorien anlegen.
// Dann kommt diese Liste vom Server statt aus dieser Datei.

export const CATEGORIES = [
  { id: 'privat',   label: 'Privat',   color: '#16a34a' },
  { id: 'arbeit',   label: 'Arbeit',   color: '#2563eb' },
  { id: 'lernen',   label: 'Lernen',   color: '#9333ea' },
  { id: 'haushalt', label: 'Haushalt', color: '#ea580c' },
];

export function findCategory(id) {
  return CATEGORIES.find(category => category.id === id);
}
