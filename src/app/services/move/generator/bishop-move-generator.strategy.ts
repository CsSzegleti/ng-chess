import { Move } from '../../../models/move';
import { Bishop } from '../../../models/pieces/bishop';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';
import { AbstractMoveGeneratorStrategy } from './abstract-move-generator.strategy';

export class BishopMoveGeneratorStrategy extends AbstractMoveGeneratorStrategy<Bishop> {
  constructor() {
    super(Bishop);
  }

  override generateMoves(params: {
    position: Position;
    board: Board;
  }): Array<Move> {
    const bishop: Bishop = this.getValidPiece(
      params.position,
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
        this.moveStraightLine(params.position, params.board, direction),
      )
      .flat();
  }
}
