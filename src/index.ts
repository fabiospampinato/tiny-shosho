
/* IMPORT */

import {event2id, shortcut2id} from './utils';
import type {Disposer, Handler, Options, Shortcut} from './types';

/* MAIN */

class TinyShoSho {

  /* VARIABLES */

  private active: boolean;
  private capture: boolean;
  private target: Window | Document | HTMLElement | SVGElement | MathMLElement;
  private handlers: Record<string, Set<Handler>> = {};
  private shouldHandle: ( event: Event ) => boolean;

  /* CONSTRUCTOR */

  constructor ( options: Options = {} ) {

    this.active = false;
    this.capture = options.capture ?? false;
    this.target = options.target || document;
    this.shouldHandle = options.shouldHandleEvent || ( () => true );

  }

  /* PRIVATE API */

  private onDown = ( event: Event ): void => {

    if ( !( event instanceof KeyboardEvent ) ) return;
    if ( !this.shouldHandle ( event ) ) return;

    const id = event2id ( event );

    this.triggerId ( id, event );

  };

  private triggerId = ( id: string, event?: Event ): boolean => {

    const handlers = this.handlers[id];

    if ( !handlers ) return false;

    for ( const handler of handlers ) {

      if ( handler ( event ) === true ) {

        event?.preventDefault ();
        event?.stopImmediatePropagation ();

        return true;

      }

    }

    return false;

  };

  /* PUBLIC API */

  register = ( shortcut: Shortcut, handler: Handler ): Disposer => {

    const id = shortcut2id ( shortcut );
    const handlers = ( this.handlers[id] ||= new Set () );
    const fn: Handler = ( event?: Event ) => handler ( event );

    handlers.add ( fn );

    return (): void => {

      handlers.delete ( fn );

    };

  };

  reset = (): void => {

    this.handlers = {};

  };

  trigger = ( shortcut: Shortcut, event?: Event ): boolean => {

    const id = shortcut2id ( shortcut );

    return this.triggerId ( id, event );

  };

  start = (): void => {

    if ( this.active ) return;

    this.active = true;

    this.target.addEventListener ( 'keydown', this.onDown, { capture: this.capture } );

  };

  stop = (): void => {

    if ( !this.active ) return;

    this.active = false;

    this.target.removeEventListener ( 'keydown', this.onDown, { capture: this.capture } );

  };

}

/* EXPORT */

export default TinyShoSho;
export type {Handler, Options, Shortcut};
