import { Injectable, signal } from '@angular/core';
import { Move } from './move';
import { Piece } from './pieces/piece';

@Injectable({ providedIn: 'root' })
export class MoveStack {
  private moves = signal<Array<Move>>([]);

  list() {
    return this.moves();
  }

  push(move: Move) {
    this.moves.update((prev) => [...prev, move]);
  }

  pop(): Move | undefined {
    const lastMove = this.moves().pop();
    this.moves.update((prev) => [...prev]);
    return lastMove;
  }

  last(): Move | undefined {
    const last = this.moves().length - 1;
    if (last < 0) return;
    return this.moves()[last];
  }

  hasMoved(piece: Piece): boolean {
    return !!this.moves().find((move) => move.piece === piece);
  }
}
