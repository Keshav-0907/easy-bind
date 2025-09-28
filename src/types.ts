export type ShortcutCallback = (e: KeyboardEvent) => void;

export type PrimaryKey = 'ctrl' | 'cmd' | 'alt' | 'shift';

export type SecondaryKey = 
  | 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h' | 'i' | 'j' | 'k' | 'l' | 'm' | 'n' | 'o' | 'p' | 'q' | 'r' | 's' | 't' | 'u' | 'v' | 'w' | 'x' | 'y' | 'z'
  | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
  | 'f1' | 'f2' | 'f3' | 'f4' | 'f5' | 'f6' | 'f7' | 'f8' | 'f9' | 'f10' | 'f11' | 'f12'
  | 'enter' | 'escape' | 'tab' | 'space' | 'backspace' | 'delete'
  | 'arrowup' | 'arrowdown' | 'arrowleft' | 'arrowright'
  | 'home' | 'end' | 'pageup' | 'pagedown'
  | 'insert' | 'capslock' | 'numlock' | 'scrolllock'
  | ';' | '=' | ',' | '-' | '.' | '/' | '`' | '[' | '\\' | ']' | "'"
  | 'numpad0' | 'numpad1' | 'numpad2' | 'numpad3' | 'numpad4' | 'numpad5' | 'numpad6' | 'numpad7' | 'numpad8' | 'numpad9'
  | 'numpadadd' | 'numpadsubtract' | 'numpadmultiply' | 'numpaddivide' | 'numpadenter' | 'numpaddecimal';

export type KeyCombo = `${PrimaryKey}+${SecondaryKey}` | 
  `${PrimaryKey}+${PrimaryKey}+${SecondaryKey}` | 
  `${PrimaryKey}+${PrimaryKey}+${PrimaryKey}+${SecondaryKey}` |
  `${PrimaryKey}+${PrimaryKey}+${PrimaryKey}+${PrimaryKey}+${SecondaryKey}`;

export interface ShortcutOptions {
  preventDefault?: boolean;
}
