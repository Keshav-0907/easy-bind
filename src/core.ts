import type { ShortcutCallback, ShortcutOptions, KeyCombo } from './types.js';

const shortcuts = new Map<string, { callback: ShortcutCallback; options?: ShortcutOptions }>();

function normalizeCombo(combo: string): string {
  return combo
    .toLowerCase()
    .split('+')
    .map((k: string) => k.trim())
    .sort()
    .join('+');
}

function buildKeyCombo(e: KeyboardEvent): string {
  const keys = [
    e.ctrlKey ? 'ctrl' : '',
    e.metaKey ? 'cmd' : '',
    e.altKey ? 'alt' : '',
    e.shiftKey ? 'shift' : '',
    e.key.toLowerCase()
  ].filter(Boolean);

  return keys.sort().join('+');
}

function handler(e: KeyboardEvent) {
  const combo = buildKeyCombo(e);
  const binding = shortcuts.get(combo);
  if (binding) {
    if (binding.options?.preventDefault) e.preventDefault();
    binding.callback(e);
  }
}

let listening = false;

export function startListening() {
  if (!listening) {
    window.addEventListener('keydown', handler);
    listening = true;
  }
}

export function stopListening() {
  if (listening) {
    window.removeEventListener('keydown', handler);
    listening = false;
  }
}

export function bindShortcut(combo: KeyCombo, callback: ShortcutCallback, options?: ShortcutOptions) {
  shortcuts.set(normalizeCombo(combo), options ? { callback, options } : { callback });
}

export function unbindShortcut(combo: KeyCombo) {
  shortcuts.delete(normalizeCombo(combo));
}
