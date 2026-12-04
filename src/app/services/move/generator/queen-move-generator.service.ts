import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Queen } from '../../../models/pieces/queen';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class QueenMoveGeneratorServcie extends AbstractMoveGeneratorService<Queen> {
  constructor() {
    super(Queen);
  }

  override possibleNewPositions(params: {
    currentPosition: Position;
    board: Board;
  }): Array<Move> {
    const queen: Queen = this.getValidPiece(
      params.currentPosition,
      params.board,
    ) as Queen;
    const moveHelper = this.moveHelperContext.getMoveHelper(queen.color);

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
      .map((direction) =>
        this.moveStraightLine(params.currentPosition, params.board, direction),
      )
      .flat();
  }
}
