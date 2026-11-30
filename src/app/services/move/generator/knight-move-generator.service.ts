import { Move } from '../../../models/move';
import { Knight } from '../../../models/pieces/knight';
import { Position } from '../../../models/position';
import { Direction } from '../../../util/move/move-helper';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class KnightMoveGeneratorStervice extends AbstractMoveGeneratorService<Knight> {
  override possibleNewPositions(currentPosition: Position): Array<Move> {
    const knight: Knight = this.getValidPiece(currentPosition);
    const moveHelper = this.moveHelperContext.getMoveHelper(knight.color);

    const moveInSequence = (
      ...directions: Direction[]
    ): Position | undefined => {
      let newPosition: Position | undefined = currentPosition;

      let i = 0;
      while (i < directions.length && newPosition) {
        newPosition = directions[i](newPosition);
      }

      const destPiece = this.board.getPieceAt(newPosition);

      if (destPiece && knight.isFriendly(destPiece)) return;

      return newPosition;
    };

    return [
      [moveHelper.moveUp, moveHelper.moveUp, moveHelper.moveLeft],
      [moveHelper.moveUp, moveHelper.moveUp, moveHelper.moveRight],
      [moveHelper.moveDown, moveHelper.moveDown, moveHelper.moveLeft],
      [moveHelper.moveDown, moveHelper.moveDown, moveHelper.moveRight],
      [moveHelper.moveUp, moveHelper.moveLeft, moveHelper.moveLeft],
      [moveHelper.moveUp, moveHelper.moveRight, moveHelper.moveRight],
      [moveHelper.moveDown, moveHelper.moveLeft, moveHelper.moveLeft],
      [moveHelper.moveDown, moveHelper.moveRight, moveHelper.moveRight],
    ]
      .map((seq) => {
        const newPosition = moveInSequence(...seq);
        const move = new Move(currentPosition, newPosition, knight);
        const destinationPiece = this.board.getPieceAt(newPosition);

        return destinationPiece
          ? move.with(new Move(newPosition, undefined, destinationPiece))
          : move;
      })
      .filter((position) => !!position);
  }
}
