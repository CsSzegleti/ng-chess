import { Move } from '../../../models/move';
import { Rook } from '../../../models/pieces/rook';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class RookMoveGeneratorServcie extends AbstractMoveGeneratorService<Rook> {
  constructor() {
    super(Rook);
  }

  possibleNewPositions(currentPosition: Position): Array<Move> {
    const rook: Rook = this.getValidPiece(currentPosition) as Rook;
    const moveHelper = this.moveHelperContext.getMoveHelper(rook.color);

    let possibleMoves: Array<Move> = [];

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveUp),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDown),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveLeft),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveRight),
    );
    return possibleMoves;
  }
}
