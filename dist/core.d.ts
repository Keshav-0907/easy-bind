import type { ShortcutCallback, ShortcutOptions, KeyCombo } from './types.js';
export declare function startListening(): void;
export declare function stopListening(): void;
export declare function bindShortcut(combo: KeyCombo, callback: ShortcutCallback, options?: ShortcutOptions): void;
export declare function unbindShortcut(combo: KeyCombo): void;
