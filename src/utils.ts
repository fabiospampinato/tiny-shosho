
/* IMPORT */

import {MODIFIERS_MASKS, TRIGGERS_ALIASES} from './constants';
import type {Shortcut} from './types';

/* HELPERS */

const normalizeKey = ( key: string, keyCode: string = '' ): string => {

  if ( key in TRIGGERS_ALIASES ) { // Alias key

    return TRIGGERS_ALIASES[key];

  } else if ( /^Digit[1-9]$/.test ( keyCode ) && !/^[0-9]$/.test ( key ) ) { // Digit key

    return keyCode.slice ( -1 );

  } else if ( /^Key[A-Z]$/.test ( keyCode ) && !/^[A-Z]$/i.test ( key ) ) { // Letter key

    return keyCode.slice ( -1 );

  } else if ( key.length === 1 ) { // Uppercasable potential letter key

    return key.toUpperCase ();

  } else { // Other key

    return key;

  }

};

const splitKeys = ( shortcut: Shortcut ): string[] => {

  return shortcut.split ( /\+(?!$)/ );

};

/* MAIN */

const event2id = ( event: KeyboardEvent ): string => {

  let modifier = 0;

  const {altKey, ctrlKey, metaKey, shiftKey} = event;
  const {Alt, Control, Meta, Shift} = MODIFIERS_MASKS;

  if ( altKey ) modifier |= Alt;
  if ( ctrlKey ) modifier |= Control;
  if ( metaKey ) modifier |= Meta;
  if ( shiftKey ) modifier |= Shift;

  const key = normalizeKey ( event.key, event.code );
  const trigger = key in MODIFIERS_MASKS ? '' : key;

  return `${modifier}:${trigger}`;

};

const shortcut2id = ( shortcut: Shortcut ): string => {

  let modifier = 0;
  let trigger = '';

  const keys = splitKeys ( shortcut );

  for ( let i = 0, l = keys.length; i < l; i++ ) {

    const key = normalizeKey ( keys[i] );

    if ( key in MODIFIERS_MASKS ) { // Modifier

      modifier |= MODIFIERS_MASKS[key];

    } else { // Trigger

      trigger = key;

    }

  }

  return `${modifier}:${trigger}`;

};

/* EXPORT */

export {event2id, shortcut2id};
