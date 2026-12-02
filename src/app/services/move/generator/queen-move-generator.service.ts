import { Board } from '../../../models/board';
import { Move } from '../../../models/move';
import { Queen } from '../../../models/pieces/queen';
import { Position } from '../../../models/position';
import { AbstractMoveGeneratorService } from './abstract-move-generator.service';

export class QueenMoveGeneratorServcie extends AbstractMoveGeneratorService<Queen> {
  constructor() {
    super(Queen);
  }

  override possibleNewPositions(
    currentPosition: Position,
    board: Board,
  ): Array<Move> {
    const queen: Queen = this.getValidPiece(currentPosition, board) as Queen;
    const moveHelper = this.moveHelperContext.getMoveHelper(queen.color);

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

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalUpLeft,
      ),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalUpRight,
      ),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalDownRight,
      ),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(
        currentPosition,
        board,
        moveHelper.moveDiagonalDownLeft,
      ),
    );

    return possibleMoves;
  }
}
