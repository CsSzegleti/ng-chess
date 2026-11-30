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

    let possibleIndexes: Array<Move> = [];

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveUp),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDown),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveLeft),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveRight),
    );
    return possibleIndexes;
  }
}
