import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Knight } from '../../../models/pieces/knight';
import { Position } from '../../../models/position';
import { Direction } from '../../../util/move/move-helper';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class KnightMoveGeneratorService extends AbstractMoveGeneratorService<Knight> {
  constructor() {
    super(Knight);
  }
  override possibleNewPositions(params: {
    currentPosition: Position;
    board: Board;
  }): Array<Move> {
    const knight: Knight = this.getValidPiece(
      params.currentPosition,
      params.board,
    );
    const moveHelper = this.moveHelperContext.getMoveHelper(knight.color);

    const moveInSequence = (
      ...directions: Direction[]
    ): Position | undefined => {
      let newPosition: Position | undefined = params.currentPosition;

      let i = 0;
      while (i < directions.length && newPosition) {
        newPosition = directions[i](newPosition);
        i++;
      }

      const destPiece = params.board.getPieceAt(newPosition);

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
        const move = new Move(params.currentPosition, newPosition, knight);
        const destinationPiece = params.board.getPieceAt(newPosition);

        return destinationPiece
          ? move.with(new Move(newPosition, undefined, destinationPiece))
          : move;
      })
      .filter((position) => !!position);
  }
}
