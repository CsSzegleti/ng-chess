import { AbstractMoveGeneratorService } from './abstract-move-generator.service';
import { Move } from '../../../models/move';
import { Bishop } from '../../../models/pieces/bishop';
import { Position } from '../../../models/position';
import { Board } from '../../../models/board';

export class BishopMoveGeneratorService extends AbstractMoveGeneratorService<Bishop> {
  constructor() {
    super(Bishop);
  }

  override possibleNewPositions(currentPosition: Position, board: Board): Array<Move> {
    const bishop: Bishop = this.getValidPiece(currentPosition, board) as Bishop;
    const moveHelper = this.moveHelperContext.getMoveHelper(bishop.color);

    let possibleIndexes: Array<Move> = [];

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalUpLeft,
      ),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalUpRight,
      ),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalDownRight,
      ),
    );

    possibleIndexes = possibleIndexes.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalDownLeft,
      ),
    );
    return possibleIndexes;
  }
}
