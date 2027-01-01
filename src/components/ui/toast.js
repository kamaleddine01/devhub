// Notifications éphémères (toasts).
import { useSyncExternalStore } from 'react';
let items = [];
const ls = new Set();
const emit = () => ls.forEach((l) => l());
let id = 0;
export function toast(text) {
  const t = { id: ++id, text };
  items = [...items, t].slice(-3);
  emit();
  setTimeout(() => { items = items.filter((x) => x.id !== t.id); emit(); }, 2600);
}
export const useToasts = () => useSyncExternalStore((l) => { ls.add(l); return () => ls.delete(l); }, () => items, () => items);
