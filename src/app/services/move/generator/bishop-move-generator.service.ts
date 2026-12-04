import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Move } from '../../../models/move';
import { Bishop } from '../../../models/pieces/bishop';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';

export class BishopMoveGeneratorService extends AbstractMoveGeneratorService<Bishop> {
  constructor() {
    super(Bishop);
  }

  override possibleNewPositions(params: {
    currentPosition: Position;
    board: Board;
  }): Array<Move> {
    const bishop: Bishop = this.getValidPiece(
      params.currentPosition,
      params.board,
    ) as Bishop;
    const moveHelper = this.moveHelperContext.getMoveHelper(bishop.color);

    return [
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
