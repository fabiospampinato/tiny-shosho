
/* MAIN */

const IS_MAC = ((): boolean => {
  const platform = globalThis.navigator?.platform || globalThis.process?.platform;
  return /mac|ipod|iphone|ipad|darwin/i.test ( platform );
})();

const MODIFIERS_MASKS = { // A map of modifiers to their bitmask values
  Alt: 0b0001,
  Control: 0b0010,
  Meta: 0b0100,
  Shift: 0b1000
};

const TRIGGERS_ALIASES = { // A map of our names to browser names
  Option: 'Alt',
  Command: 'Meta',
  Cmd: 'Meta',
  Ctrl: 'Control',
  CommandOrControl: IS_MAC ? 'Meta' : 'Control',
  CmdOrCtrl: IS_MAC ? 'Meta' : 'Control',
  Del: 'Delete',
  Down: 'ArrowDown',
  Left: 'ArrowLeft',
  Right: 'ArrowRight',
  Up: 'ArrowUp',
  Esc: 'Escape',
  Return: 'Enter',
  Plus: '+',
  Space: ' ',
  Spacebar: ' '
};

/* EXPORT */

export {IS_MAC, MODIFIERS_MASKS, TRIGGERS_ALIASES};
