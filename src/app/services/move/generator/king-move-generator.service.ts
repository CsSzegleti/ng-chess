import { BoardFile } from '../../../enums/board-file';
import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { King } from '../../../models/pieces/king';
import { Rook } from '../../../models/pieces/rook';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class KingMoveGeneratorServcie extends AbstractMoveGeneratorService<King> {
  constructor() {
    super(King);
  }

  override possibleNewPositions(currentPosition: Position, board: Board): Array<Move> {
    const king: King = this.getValidPiece(currentPosition, board) as King;
    const moveHelper = this.moveHelperContext.getMoveHelper(king.color);

    const castleLong = (): Move | undefined => {
      if (this.moveStack.hasMoved(king)) return;

      const rookPosition = new Position(BoardFile.a, currentPosition.rank);
      const rook = board.getPieceAt(rookPosition);
      if (!(rook instanceof Rook) || this.moveStack.hasMoved(rook)) return;

      let file = rookPosition.file + 1;
      while (file < currentPosition.file) {
        const intermediaryPosition = new Position(file, currentPosition.rank);
        if (board.getPieceAt(intermediaryPosition)) return;
        file++;
      }
      return new Move(
        currentPosition,
        new Position(currentPosition.file - 2, currentPosition.rank),
      ).with(
        new Move(
          rookPosition,
          new Position(currentPosition.file - 1, currentPosition.rank),
          rook,
        ),
      );
    };

    const castleShort = (): Move | undefined => {
      if (this.moveStack.hasMoved(king)) return;

      const rookPosition = new Position(BoardFile.h, currentPosition.rank);
      const rook = board.getPieceAt(rookPosition);
      if (!(rook instanceof Rook) || this.moveStack.hasMoved(rook)) return;

      let file = rookPosition.file - 1;
      while (file > currentPosition.file) {
        debugger
        const intermediaryPosition = new Position(file, currentPosition.rank);
        if (board.getPieceAt(intermediaryPosition)) return;
        file--;
      }
      debugger;
      return new Move(
        currentPosition,
        new Position(currentPosition.file + 2, currentPosition.rank),
      ).with(
        new Move(
          rookPosition,
          new Position(currentPosition.file + 1, currentPosition.rank),
          rook,
        ),
      );
    };

    return [
      moveHelper.moveUp,
      moveHelper.moveDown,
      moveHelper.moveLeft,
      moveHelper.moveRight,
      moveHelper.moveDiagonalUpLeft,
      moveHelper.moveDiagonalUpRight,
      moveHelper.moveDiagonalDownRight,
      moveHelper.moveDiagonalDownLeft,
    ]
      .map((direction) => {
        const newPosition = direction(currentPosition);
        if (!newPosition) return;
        const move = new Move(currentPosition, newPosition, king);
        const pieceInWay = board.getPieceAt(newPosition);
        if (pieceInWay) {
          if (king.isOpponent(pieceInWay)) {
            return move.with(new Move(newPosition, undefined, pieceInWay));
          } else {
            return;
          }
        } else {
          return move;
        }
      })
      .concat(castleLong())
      .concat(castleShort())
      .filter((move) => !!move);
  }
}
