
/* MAIN - BASICS */

type Disposer = {
  (): void
};

type Handler = {
  ( event?: Event ): boolean | void
};

type Options = {
  capture?: boolean,
  target?: Window | Document | HTMLElement | SVGElement | MathMLElement,
  shouldHandleEvent?: ( event: Event ) => boolean
};

/* MAIN - SHORTCUT */

type ModifierAlt = 'Alt' | 'Option';
type ModifierCmd = 'Command' | 'Cmd' | 'Meta';
type ModifierCtrl = 'Control' | 'Ctrl';
type ModifierCmdOrCtrl = 'CommandOrControl' | 'CmdOrCtrl';
type ModifierShift = 'Shift';
type Modifier = ModifierAlt | ModifierCmd | ModifierCtrl | ModifierCmdOrCtrl | ModifierShift;

type TriggerDigit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
type TriggerLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T' | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z';
type TriggerFunction = 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6' | 'F7' | 'F8' | 'F9' | 'F10' | 'F11' | 'F12';
type TriggerSpecial = 'Backspace' | 'Del' | 'Delete' | 'Down' | 'End' | 'Enter' | 'Return' | 'Esc' | 'Escape' | 'Home' | 'Left' | 'PageDown' | 'PageUp' | 'Right' | 'Space' | 'Spacebar' | 'Tab' | 'Up' | 'Plus';
type TriggerPunctuation = '!' | '@' | '#' | '$' | '%' | '^' | '&' | '*' | '(' | ')' | '-' | '_' | '+' | '=' | '[' | '{' | ']' | '}' | '\\' | '|' | ';' | ':' | "'" | '"' | '<' | '>' | '/' | '?' | '~' | '`';
type Trigger = TriggerDigit | TriggerLetter | TriggerFunction | TriggerSpecial | TriggerPunctuation;

type Decrement<N extends number> = [never, 0, 1, 2, 3, 4][N];

type ModifierFamily<T extends Modifier> =
  T extends ModifierAlt ? ModifierAlt :
  T extends ModifierCmd ? ModifierCmd :
  T extends ModifierCtrl ? ModifierCtrl :
  T extends ModifierCmdOrCtrl ? ModifierCmdOrCtrl :
  T extends ModifierShift ? ModifierShift :
  never;

type ShortcutTail<Pool extends Modifier, Full extends Modifier, Depth extends number> =
  | `+${Trigger}`
  | (Depth extends 0 ? never : (Pool extends infer M extends Modifier ? `+${M}${ShortcutTail<Exclude<Full, ModifierFamily<M>>, Exclude<Full, ModifierFamily<M>>, Decrement<Depth>>}` : never));

type ShortcutHeadAndTail<Pool extends Modifier = Modifier, Full extends Modifier = Pool> =
  | Trigger
  | (Pool extends infer M extends Modifier ? `${M}${ShortcutTail<Exclude<Full, ModifierFamily<M>>, Exclude<Full, ModifierFamily<M>>, Decrement<4>>}` : never);

type Shortcut = ShortcutHeadAndTail;

/* EXPORT */

export type {Disposer, Handler, Options, Shortcut};
