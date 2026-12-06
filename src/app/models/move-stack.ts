import { computed, Injectable, signal } from '@angular/core';
import { Move } from './move';
import { Piece } from './pieces/piece';

@Injectable({ providedIn: 'root' })
export class MoveStack {
  private _moves = signal<Array<Move>>([]);

  readonly list = this._moves.asReadonly();
  readonly count = computed(() => this._moves().length);

  push(move: Move) {
    this._moves.update((prev) => [...prev, move]);
  }

  pop(): Move | undefined {
    const lastMove = this._moves().pop();
    this._moves.update((prev) => [...prev]);
    return lastMove;
  }

  last(): Move | undefined {
    const last = this._moves().length - 1;
    if (last < 0) return;
    return this._moves()[last];
  }

  hasMoved(piece: Piece): boolean {
    return !!this._moves().find((move) => move.piece === piece);
  }

}
