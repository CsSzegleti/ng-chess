import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Rook } from '../../../models/pieces/rook';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class RookMoveGeneratorServcie extends AbstractMoveGeneratorService<Rook> {
  constructor() {
    super(Rook);
  }

  override possibleNewPositions(
    currentPosition: Position,
    board: Board,
  ): Array<Move> {
    const rook: Rook = this.getValidPiece(currentPosition, board) as Rook;
    const moveHelper = this.moveHelperContext.getMoveHelper(rook.color);

    let possibleMoves: Array<Move> = [];

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, board, moveHelper.moveUp),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, board, moveHelper.moveDown),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, board, moveHelper.moveLeft),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, board, moveHelper.moveRight),
    );
    return possibleMoves;
  }
}
