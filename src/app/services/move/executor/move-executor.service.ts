import { Service } from '@angular/core';
import { Move } from '../../../models/move';
import { Board } from '../../../models/board';
import { Piece } from '../../../models/pieces/piece';

@Service()
export class MoveExecutorService {
  execute(move: Move, board: Board) {
    if (move.other) {
      this.execute(move.other, board);
    }

    const pickUpPiece = (): Piece | undefined => {
      if (move.from) {
        const fromTile = board.getTileAt(move.from!);
        const fromPiece = fromTile.piece;
        fromTile.piece = undefined;
        return fromPiece;
      } else return move.piece;
    };

    const fromPiece = pickUpPiece();
    if (!fromPiece) return;

    const movePiece = () => {
      if (move.to) {
        const toTile = board.getTileAt(move.to);
        toTile.piece = fromPiece;
      } else {
        board.capturedPieces.push(fromPiece);
      }
    };

    movePiece();
  }

  undo(move: Move, board: Board) {
    const pickUpPiece = (): Piece | undefined => {
      if (move.to) {
        const toTile = board.getTileAt(move.to);
        const toPiece = toTile.piece;
        toTile.piece = undefined;
        return toPiece;
      } else {
        return board.capturedPieces.pop();
      }
    };

    const piece = pickUpPiece();
    if (!piece) return;

    const movePiece = () => {
      const fromTile = board.getTileAt(move.from!);
      fromTile.piece = piece;
    };

    movePiece();

    if (move.other) {
      this.undo(move.other, board);
    }
  }
}
