import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Rook } from '../../../models/pieces/rook';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorStrategy } from './abstract-move-generator.strategy';

export class RookMoveGeneratorStrategy extends AbstractMoveGeneratorStrategy<Rook> {
  constructor() {
    super(Rook);
  }

  override generateMoves(params: {
    position: Position;
    board: Board;
  }): Array<Move> {
    const rook: Rook = this.getValidPiece(
      params.position,
      params.board,
    ) as Rook;
    const moveHelper = this.moveHelperContext.getMoveHelper(rook.color);

    return [
      moveHelper.moveUp,
      moveHelper.moveDown,
      moveHelper.moveLeft,
      moveHelper.moveRight,
    ]
      .map((direction) =>
        this.moveStraightLine(params.position, params.board, direction),
      )
      .flat();
  }
}
