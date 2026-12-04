import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Rook } from '../../../models/pieces/rook';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class RookMoveGeneratorServcie extends AbstractMoveGeneratorService<Rook> {
  constructor() {
    super(Rook);
  }

  override possibleNewPositions(params: {
    currentPosition: Position;
    board: Board;
  }): Array<Move> {
    const rook: Rook = this.getValidPiece(
      params.currentPosition,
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
        this.moveStraightLine(params.currentPosition, params.board, direction),
      )
      .flat();
  }
}
