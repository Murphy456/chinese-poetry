const KEY = 'shijian:favorites:v1';
export function loadFavorites() {
  try { const stored = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(stored) ? stored.filter(x => x && typeof x.key === 'string' && typeof x.label === 'string').slice(0,200) : []; } catch { return []; }
}
export function saveFavorites(items) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); return true; } catch { return false; }
}
