
/* IMPORT */

import TinyShoSho from '../src';

/* HELPERS */

const yep = message => {
  return () => {
    console.log ( `✅ ${message}` );
    return true;
  };
};

const nope = message => {
  return () => {
    console.log ( `❌ ${message}` );
    return false;
  };
};

/* MAIN - LISTENING */

const shortcuts = new TinyShoSho ();

shortcuts.register ( '0', yep ( '0' ) );
shortcuts.register ( '1', yep ( '1' ) );
shortcuts.register ( '2', yep ( '2' ) );
shortcuts.register ( '3', yep ( '3' ) );
shortcuts.register ( '4', yep ( '4' ) );
shortcuts.register ( '5', yep ( '5' ) );
shortcuts.register ( '6', yep ( '6' ) );
shortcuts.register ( '7', yep ( '7' ) );
shortcuts.register ( '8', yep ( '8' ) );
shortcuts.register ( '9', yep ( '9' ) );

shortcuts.register ( 'A', yep ( 'A' ) );
shortcuts.register ( 'B', yep ( 'B' ) );
shortcuts.register ( 'C', yep ( 'C' ) );
shortcuts.register ( 'D', yep ( 'D' ) );
shortcuts.register ( 'E', yep ( 'E' ) );
shortcuts.register ( 'F', yep ( 'F' ) );
shortcuts.register ( 'G', yep ( 'G' ) );
shortcuts.register ( 'H', yep ( 'H' ) );
shortcuts.register ( 'I', yep ( 'I' ) );
shortcuts.register ( 'J', yep ( 'J' ) );
shortcuts.register ( 'K', yep ( 'K' ) );
shortcuts.register ( 'L', yep ( 'L' ) );
shortcuts.register ( 'M', yep ( 'M' ) );
shortcuts.register ( 'N', yep ( 'N' ) );
shortcuts.register ( 'O', yep ( 'O' ) );
shortcuts.register ( 'P', yep ( 'P' ) );
shortcuts.register ( 'Q', yep ( 'Q' ) );
shortcuts.register ( 'R', yep ( 'R' ) );
shortcuts.register ( 'S', yep ( 'S' ) );
shortcuts.register ( 'T', yep ( 'T' ) );
shortcuts.register ( 'U', yep ( 'U' ) );
shortcuts.register ( 'V', yep ( 'V' ) );
shortcuts.register ( 'W', yep ( 'W' ) );
shortcuts.register ( 'X', yep ( 'X' ) );
shortcuts.register ( 'Y', yep ( 'Y' ) );
shortcuts.register ( 'Z', yep ( 'Z' ) );

shortcuts.register ( 'F1', yep ( 'F1' ) );
shortcuts.register ( 'F2', yep ( 'F2' ) );
shortcuts.register ( 'F3', yep ( 'F3' ) );
shortcuts.register ( 'F4', yep ( 'F4' ) );
shortcuts.register ( 'F5', yep ( 'F5' ) );
shortcuts.register ( 'F6', yep ( 'F6' ) );
shortcuts.register ( 'F7', yep ( 'F7' ) );
shortcuts.register ( 'F8', yep ( 'F8' ) );
shortcuts.register ( 'F9', yep ( 'F9' ) );
shortcuts.register ( 'F10', yep ( 'F10' ) );
shortcuts.register ( 'F11', yep ( 'F11' ) );
shortcuts.register ( 'F12', yep ( 'F12' ) );

shortcuts.register ( 'Down', yep ( 'Down' ) );
shortcuts.register ( 'Left', yep ( 'Left' ) );
shortcuts.register ( 'Right', yep ( 'Right' ) );
shortcuts.register ( 'Up', yep ( 'Up' ) );

shortcuts.register ( 'Backspace', yep ( 'Backspace' ) );
shortcuts.register ( 'Delete', yep ( 'Delete' ) );
shortcuts.register ( 'End', yep ( 'End' ) );
shortcuts.register ( 'Enter', yep ( 'Enter' ) );
shortcuts.register ( 'Escape', yep ( 'Escape' ) );
shortcuts.register ( 'Home', yep ( 'Home' ) );
shortcuts.register ( 'PageDown', yep ( 'PageDown' ) );
shortcuts.register ( 'PageUp', yep ( 'PageUp' ) );
shortcuts.register ( 'Space', yep ( 'Space' ) );
shortcuts.register ( 'Tab', yep ( 'Tab' ) );
shortcuts.register ( 'Plus', nope ( 'Plus (Alias)' ) );

shortcuts.register ( 'Alt', nope ( 'Alt' ) );
shortcuts.register ( 'Option', nope ( 'Option' ) );
shortcuts.register ( 'Cmd', nope ( 'Cmd' ) );
shortcuts.register ( 'Command', nope ( 'Command' ) );
shortcuts.register ( 'Meta', nope ( 'Meta' ) );
shortcuts.register ( 'Ctrl', nope ( 'Ctrl' ) );
shortcuts.register ( 'Control', nope ( 'Control' ) );
shortcuts.register ( 'Shift', nope ( 'Shift' ) );
shortcuts.register ( 'CmdOrCtrl', nope ( 'CmdOrCtrl' ) );
shortcuts.register ( 'CommandOrControl', nope ( 'CommandOrControl' ) );

shortcuts.register ( '!', nope ( 'ExclationMark' ) );
shortcuts.register ( '"', nope ( 'DoubleQuote' ) );
shortcuts.register ( '#', nope ( 'Hash' ) );
shortcuts.register ( '$', nope ( 'Dollar' ) );
shortcuts.register ( '%', nope ( 'Percent' ) );
shortcuts.register ( '&', nope ( 'Ampersand' ) );
shortcuts.register ( '\'', nope ( 'Quote' ) );
shortcuts.register ( '(', nope ( 'ParenthesisLeft' ) );
shortcuts.register ( ')', nope ( 'ParenthesisRight' ) );
shortcuts.register ( '*', nope ( 'Asterisk' ) );
shortcuts.register ( '+', nope ( 'Plus' ) );
shortcuts.register ( ',', nope ( 'Comma' ) );
shortcuts.register ( '-', nope ( 'Minus' ) );
shortcuts.register ( '.', nope ( 'Period' ) );
shortcuts.register ( '/', nope ( 'Slash' ) );
shortcuts.register ( ':', nope ( 'Colon' ) );
shortcuts.register ( ';', nope ( 'Semicolon' ) );
shortcuts.register ( '<', nope ( 'LessThan' ) );
shortcuts.register ( '=', nope ( 'Equal' ) );
shortcuts.register ( '>', nope ( 'GreaterThan' ) );
shortcuts.register ( '?', nope ( 'QuestionMark' ) );
shortcuts.register ( '@', nope ( 'At' ) );
shortcuts.register ( '[', nope ( 'BracketLeft' ) );
shortcuts.register ( '\\', nope ( 'Backslash' ) );
shortcuts.register ( ']', nope ( 'BracketRight' ) );
shortcuts.register ( '^', nope ( 'Caret' ) );
shortcuts.register ( '_', nope ( 'Underscore' ) );
shortcuts.register ( '`', nope ( 'Backquote' ) );
shortcuts.register ( '{', nope ( 'BraceLeft' ) );
shortcuts.register ( '|', nope ( 'Pipe' ) );
shortcuts.register ( '}', nope ( 'BraceRight' ) );
shortcuts.register ( '~', nope ( 'Tilde' ) );

shortcuts.register ( 'Shift+Plus', nope ( 'Shift+Plus (Alias)' ) );
shortcuts.register ( 'Shift+!', nope ( 'Shift+ExclationMark' ) );
shortcuts.register ( 'Shift+"', nope ( 'Shift+DoubleQuote' ) );
shortcuts.register ( 'Shift+#', nope ( 'Shift+Hash' ) );
shortcuts.register ( 'Shift+$', nope ( 'Shift+Dollar' ) );
shortcuts.register ( 'Shift+%', nope ( 'Shift+Percent' ) );
shortcuts.register ( 'Shift+&', nope ( 'Shift+Ampersand' ) );
shortcuts.register ( 'Shift+\'', nope ( 'Shift+Quote' ) );
shortcuts.register ( 'Shift+(', nope ( 'Shift+ParenthesisLeft' ) );
shortcuts.register ( 'Shift+)', nope ( 'Shift+ParenthesisRight' ) );
shortcuts.register ( 'Shift+*', nope ( 'Shift+Asterisk' ) );
shortcuts.register ( 'Shift++', nope ( 'Shift+Plus' ) );
shortcuts.register ( 'Shift+,', nope ( 'Shift+Comma' ) );
shortcuts.register ( 'Shift+-', nope ( 'Shift+Minus' ) );
shortcuts.register ( 'Shift+.', nope ( 'Shift+Period' ) );
shortcuts.register ( 'Shift+/', nope ( 'Shift+Slash' ) );
shortcuts.register ( 'Shift+:', nope ( 'Shift+Colon' ) );
shortcuts.register ( 'Shift+;', nope ( 'Shift+Semicolon' ) );
shortcuts.register ( 'Shift+<', nope ( 'Shift+LessThan' ) );
shortcuts.register ( 'Shift+=', nope ( 'Shift+Equal' ) );
shortcuts.register ( 'Shift+>', nope ( 'Shift+GreaterThan' ) );
shortcuts.register ( 'Shift+?', nope ( 'Shift+QuestionMark' ) );
shortcuts.register ( 'Shift+@', nope ( 'Shift+At' ) );
shortcuts.register ( 'Shift+[', nope ( 'Shift+BracketLeft' ) );
shortcuts.register ( 'Shift+\\', nope ( 'Shift+Backslash' ) );
shortcuts.register ( 'Shift+]', nope ( 'Shift+BracketRight' ) );
shortcuts.register ( 'Shift+^', nope ( 'Shift+Caret' ) );
shortcuts.register ( 'Shift+_', nope ( 'Shift+Underscore' ) );
shortcuts.register ( 'Shift+`', nope ( 'Shift+Backquote' ) );
shortcuts.register ( 'Shift+{', nope ( 'Shift+BraceLeft' ) );
shortcuts.register ( 'Shift+|', nope ( 'Shift+Pipe' ) );
shortcuts.register ( 'Shift+}', nope ( 'Shift+BraceRight' ) );
shortcuts.register ( 'Shift+~', nope ( 'Shift+Tilde' ) );

shortcuts.register ( 'Shift+1', nope ( 'Shift+1' ) );
shortcuts.register ( 'Shift+2', nope ( 'Shift+2' ) );
shortcuts.register ( 'Shift+3', nope ( 'Shift+3' ) );
shortcuts.register ( 'Shift+4', nope ( 'Shift+4' ) );
shortcuts.register ( 'Shift+5', nope ( 'Shift+5' ) );
shortcuts.register ( 'Shift+6', nope ( 'Shift+6' ) );
shortcuts.register ( 'Shift+7', nope ( 'Shift+7' ) );
shortcuts.register ( 'Shift+8', nope ( 'Shift+8' ) );
shortcuts.register ( 'Shift+9', nope ( 'Shift+9' ) );
shortcuts.register ( 'Shift+0', nope ( 'Shift+0' ) );

shortcuts.register ( 'Shift+A', nope ( 'Shift+A' ) );
shortcuts.register ( 'Shift+B', nope ( 'Shift+B' ) );
shortcuts.register ( 'Shift+C', nope ( 'Shift+C' ) );
shortcuts.register ( 'Shift+X', nope ( 'Shift+X' ) );
shortcuts.register ( 'Shift+Y', nope ( 'Shift+Y' ) );
shortcuts.register ( 'Shift+Z', nope ( 'Shift+Z' ) );

shortcuts.register ( 'Alt+F', yep ( 'Alt+F' ) );
shortcuts.register ( 'Ctrl+Cmd+Right', yep ( 'Ctrl+Cmd+Right' ) );

shortcuts.register ( 'Alt+A', yep ( 'Alt+A' ) );
shortcuts.register ( 'Ctrl+A', yep ( 'Ctrl+A' ) );
shortcuts.register ( 'Cmd+A', yep ( 'Cmd+A' ) );
shortcuts.register ( 'CmdOrCtrl+B', yep ( 'CmdOrCtrl+B' ) );
shortcuts.register ( 'CommandOrControl+C', yep ( 'CommandOrControl+C' ) );
shortcuts.register ( 'Ctrl+Cmd+A', yep ( 'Ctrl+Cmd+A' ) );
shortcuts.register ( 'Ctrl+Shift+A', yep ( 'Ctrl+Shift+A' ) );
shortcuts.register ( 'Cmd+Shift+A', yep ( 'Cmd+Shift+A' ) );
shortcuts.register ( 'Ctrl+Cmd+1', nope ( 'NOT DISPOSED!' ) )();
shortcuts.register ( 'Ctrl+Cmd+2', yep ( 'Ctrl+Cmd+2' ) );

shortcuts.start ();

// setTimeout ( () => {
  // shosho.stop ();
  // shosho.reset ();
// }, 5000 );

/* EXPORT */

globalThis.shortcuts = shortcuts;
globalThis.S = shortcuts;
