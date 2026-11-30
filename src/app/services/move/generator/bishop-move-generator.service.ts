import { Injectable } from '@angular/core';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Move } from '../../../models/move';
import { Bishop } from '../../../models/pieces/bishop';
import { Position } from '../../../models/position';

@Injectable({
  providedIn: 'root',
})
export class BishopMoveGeneratorService extends AbstractMoveGeneratorService<Bishop> {
  constructor() {
    super(Bishop);
  }

  possibleNewPositions(currentPosition: Position): Array<Move> {
    const bishop: Bishop = this.getValidPiece(currentPosition) as Bishop;
    const moveHelper = this.moveHelperContext.getMoveHelper(bishop.color);

    let possibleIndexes: Array<Move> = [];

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalUpLeft),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalUpRight),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalDownRight),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalDownLeft),
    );
    return possibleIndexes;
  }
}
