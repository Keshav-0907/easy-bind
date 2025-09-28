const shortcuts = new Map();
function normalizeCombo(combo) {
    return combo
        .toLowerCase()
        .split('+')
        .map((k) => k.trim())
        .sort()
        .join('+');
}
function buildKeyCombo(e) {
    const keys = [
        e.ctrlKey ? 'ctrl' : '',
        e.metaKey ? 'cmd' : '',
        e.altKey ? 'alt' : '',
        e.shiftKey ? 'shift' : '',
        e.key.toLowerCase()
    ].filter(Boolean);
    return keys.sort().join('+');
}
function handler(e) {
    const combo = buildKeyCombo(e);
    const binding = shortcuts.get(combo);
    if (binding) {
        if (binding.options?.preventDefault)
            e.preventDefault();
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
export function bindShortcut(combo, callback, options) {
    shortcuts.set(normalizeCombo(combo), options ? { callback, options } : { callback });
}
export function unbindShortcut(combo) {
    shortcuts.delete(normalizeCombo(combo));
}
