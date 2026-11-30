import { Injectable } from '@angular/core';
import { Move } from './move';
import { Piece } from './pieces/piece';

@Injectable({ providedIn: 'root' })
export class MoveStack {
  private moves: Array<Move> = [];
  push(move: Move) {
    this.moves.push(move)
  }

  pop(): Move | undefined {
    return this.moves.pop()
  }

  last(): Move | undefined {
    const last = this.moves.length - 1;
    if (last < 0) return;
    return this.moves[last];
  }

  hasMoved(piece: Piece): boolean {
    return !!this.moves.find((move) => move.piece === piece);
  }
}
