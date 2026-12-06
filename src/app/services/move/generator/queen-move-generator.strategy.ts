import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Queen } from '../../../models/pieces/queen';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorStrategy } from './abstract-move-generator.strategy';

export class QueenMoveGeneratorStrategy extends AbstractMoveGeneratorStrategy<Queen> {
  constructor() {
    super(Queen);
  }

  override generateMoves(params: {
    position: Position;
    board: Board;
  }): Array<Move> {
    const queen: Queen = this.getValidPiece(
      params.position,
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
        this.moveStraightLine(params.position, params.board, direction),
      )
      .flat();
  }
}
