import { Move } from "../../../models/move";
import { Queen } from "../../../models/pieces/queen";
import { Position } from "../../../models/position";
import { AbstractMoveGeneratorService } from "./abstract-move-generator.service";

export class QueenMoveGeneratorServcie extends AbstractMoveGeneratorService<Queen> {
  constructor() {
    super(Queen);
  }

  possibleNewPositions(currentPosition: Position): Array<Move> {
    const queen: Queen = this.getValidPiece(currentPosition) as Queen;
    const moveHelper = this.moveHelperContext.getMoveHelper(queen.color);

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

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalUpLeft),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalUpRight),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalDownRight),
    );

    possibleMoves = possibleMoves.concat(
      this.moveStraightLine(currentPosition, moveHelper.moveDiagonalDownLeft),
    );

    return possibleMoves;
  }
}
