import { BoardFile } from '../../../enums/board-file';
import { Move } from '../../../models/move';
import { King } from '../../../models/pieces/king';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class KingMoveGeneratorServcie extends AbstractMoveGeneratorService<King> {
  constructor() {
    super(King);
  }

  possibleNewPositions(currentPosition: Position): Array<Move> {
    const king: King = this.getValidPiece(currentPosition) as King;
    const moveHelper = this.moveHelperContext.getMoveHelper(king.color);

    const castleARook = (): Move | undefined => {
      if (this.moveStack.hasMoved(king)) return;

      const rookPosition = new Position(BoardFile.a, currentPosition.rank);
      const rook = this.board.getPieceAt(rookPosition);
      if (!rook || this.moveStack.hasMoved(rook)) return;

      let file = rookPosition.file + 1;
      while (file < currentPosition.file) {
        const intermediaryPosition = new Position(file, currentPosition.rank);
        if (this.board.getPieceAt(intermediaryPosition)) return;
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

    const castleHRook = (): Move | undefined => {
      if (this.moveStack.hasMoved(king)) return;

      const rookPosition = new Position(BoardFile.h, currentPosition.rank);
      const rook = this.board.getPieceAt(rookPosition);
      if (!rook || this.moveStack.hasMoved(rook)) return;

      let file = rookPosition.file - 1;
      while (file < currentPosition.file) {
        const intermediaryPosition = new Position(file, currentPosition.rank);
        if (this.board.getPieceAt(intermediaryPosition)) return;
        file--;
      }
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
        const pieceInWay = this.board.getPieceAt(newPosition);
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
      .concat(castleARook())
      .concat(castleHRook())
      .filter((move) => !!move);
  }
}
